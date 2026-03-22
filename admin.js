// ============================================================
// API Admin Simplificada - v6.0.1
// Route: /api/admin
// ============================================================

export async function onRequest(context) {
  const { request, env } = context;

  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };

  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: corsHeaders });
  }

  if (request.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json', ...corsHeaders }
    });
  }

  try {
    const body = await request.json();
    const { action, data } = body;

    let result;
    
    switch (action) {
      case 'listar':
        result = await listarProdutos(env);
        break;
      
      case 'criar':
        result = await criarProduto(env, data);
        break;
      
      case 'editar':
        result = await editarProduto(env, data);
        break;
      
      case 'deletar':
        result = await deletarProduto(env, data);
        break;
      
      case 'ajustar_estoque':
        result = await ajustarEstoque(env, data);
        break;
      
      case 'estoque_baixo':
        result = await getEstoqueBaixo(env);
        break;
      
      case 'stats':
        result = await getStats(env);
        break;
      
      default:
        throw new Error(`Action '${action}' não reconhecida`);
    }

    return new Response(JSON.stringify(result), {
      status: 200,
      headers: { 'Content-Type': 'application/json', ...corsHeaders }
    });

  } catch (error) {
    console.error('Admin API Error:', error);
    
    return new Response(JSON.stringify({
      success: false,
      error: error.message
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json', ...corsHeaders }
    });
  }
}

// ============================================================
// LISTAR PRODUTOS
// ============================================================
async function listarProdutos(env) {
  const { results } = await env.DB.prepare(`
    SELECT * FROM produtos ORDER BY categoria, nome
  `).all();

  return {
    success: true,
    produtos: results
  };
}

// ============================================================
// CRIAR PRODUTO
// ============================================================
async function criarProduto(env, data) {
  const { nome, categoria, preco, estoque, estoque_minimo, tamanho, descricao, imagem } = data;

  const result = await env.DB.prepare(`
    INSERT INTO produtos (nome, categoria, preco, estoque, estoque_minimo, tamanho, descricao, imagem)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).bind(
    nome,
    categoria,
    preco,
    estoque || 0,
    estoque_minimo || 10,
    tamanho || '',
    descricao || '',
    imagem || ''
  ).run();

  return {
    success: true,
    id: result.meta.last_row_id,
    message: 'Produto criado com sucesso'
  };
}

// ============================================================
// EDITAR PRODUTO
// ============================================================
async function editarProduto(env, data) {
  const { id, nome, categoria, preco, estoque, estoque_minimo, tamanho, descricao, imagem, ativo } = data;

  await env.DB.prepare(`
    UPDATE produtos 
    SET nome = ?, categoria = ?, preco = ?, estoque = ?, estoque_minimo = ?,
        tamanho = ?, descricao = ?, imagem = ?, ativo = ?
    WHERE id = ?
  `).bind(
    nome,
    categoria,
    preco,
    estoque,
    estoque_minimo,
    tamanho || '',
    descricao || '',
    imagem || '',
    ativo ? 1 : 0,
    id
  ).run();

  return {
    success: true,
    message: 'Produto atualizado com sucesso'
  };
}

// ============================================================
// DELETAR PRODUTO (soft delete)
// ============================================================
async function deletarProduto(env, data) {
  const { id } = data;

  await env.DB.prepare(`
    UPDATE produtos SET ativo = 0 WHERE id = ?
  `).bind(id).run();

  return {
    success: true,
    message: 'Produto desativado com sucesso'
  };
}

// ============================================================
// AJUSTAR ESTOQUE
// ============================================================
async function ajustarEstoque(env, data) {
  const { produto_id, quantidade, motivo } = data;

  // Buscar estoque atual
  const produto = await env.DB.prepare(`
    SELECT estoque, nome FROM produtos WHERE id = ?
  `).bind(produto_id).first();

  if (!produto) {
    throw new Error('Produto não encontrado');
  }

  const estoque_antes = produto.estoque;
  const estoque_depois = estoque_antes + quantidade;

  // Não permitir estoque negativo
  if (estoque_depois < 0) {
    throw new Error('Estoque não pode ficar negativo');
  }

  // Atualizar estoque
  await env.DB.prepare(`
    UPDATE produtos SET estoque = ? WHERE id = ?
  `).bind(estoque_depois, produto_id).run();

  // Registrar movimentação
  await env.DB.prepare(`
    INSERT INTO movimentacoes_estoque 
    (produto_id, tipo, quantidade, estoque_antes, estoque_depois, motivo)
    VALUES (?, ?, ?, ?, ?, ?)
  `).bind(
    produto_id,
    quantidade > 0 ? 'entrada' : 'saida',
    quantidade,
    estoque_antes,
    estoque_depois,
    motivo || 'Ajuste manual'
  ).run();

  return {
    success: true,
    produto: produto.nome,
    estoque_anterior: estoque_antes,
    estoque_atual: estoque_depois,
    quantidade_ajustada: quantidade,
    message: 'Estoque ajustado com sucesso'
  };
}

// ============================================================
// ESTOQUE BAIXO
// ============================================================
async function getEstoqueBaixo(env) {
  const { results } = await env.DB.prepare(`
    SELECT * FROM v_estoque_baixo
  `).all();

  return {
    success: true,
    alertas: results,
    total: results.length
  };
}

// ============================================================
// ESTATÍSTICAS
// ============================================================
async function getStats(env) {
  const totalProdutos = await env.DB.prepare(`
    SELECT COUNT(*) as total FROM produtos WHERE ativo = 1
  `).first();

  const estoqueBaixo = await env.DB.prepare(`
    SELECT COUNT(*) as total FROM produtos 
    WHERE ativo = 1 AND estoque <= estoque_minimo
  `).first();

  const valorTotal = await env.DB.prepare(`
    SELECT SUM(preco * estoque) as total FROM produtos WHERE ativo = 1
  `).first();

  const { results: categorias } = await env.DB.prepare(`
    SELECT * FROM v_resumo_categorias
  `).all();

  return {
    success: true,
    stats: {
      total_produtos: totalProdutos.total,
      estoque_baixo: estoqueBaixo.total,
      valor_estoque: valorTotal.total || 0,
      categorias: categorias
    }
  };
}
