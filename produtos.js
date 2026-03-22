// ============================================================
// API - Listar Produtos (Público)
// Route: /api/produtos
// v6.0.1 - WhatsApp + D1
// ============================================================

export async function onRequest(context) {
  const { request, env } = context;

  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };

  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: corsHeaders });
  }

  if (request.method !== 'GET') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json', ...corsHeaders }
    });
  }

  try {
    // Buscar produtos ativos do D1
    const { results } = await env.DB.prepare(`
      SELECT 
        id,
        nome,
        categoria,
        preco,
        estoque,
        tamanho,
        descricao,
        imagem
      FROM produtos
      WHERE ativo = 1
      ORDER BY categoria, nome
    `).all();

    const categorias = [...new Set(results.map(p => p.categoria))];

    return new Response(JSON.stringify({
      success: true,
      produtos: results,
      totalProdutos: results.length,
      categorias: categorias,
      lastUpdate: new Date().toISOString()
    }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'public, max-age=60', // 1 min cache
        ...corsHeaders
      }
    });

  } catch (error) {
    console.error('Error:', error);
    
    return new Response(JSON.stringify({
      success: false,
      error: 'Failed to fetch products',
      message: error.message
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json', ...corsHeaders }
    });
  }
}
