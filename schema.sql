-- ============================================================
-- Villa Alemã™ v6.0.1 - Cloudflare D1 Database Schema
-- Versão simplificada: Produtos + Estoque
-- ============================================================

-- ============================================================
-- TABELA: produtos
-- ============================================================
CREATE TABLE IF NOT EXISTS produtos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nome TEXT NOT NULL,
  categoria TEXT NOT NULL,
  preco REAL NOT NULL,
  estoque INTEGER DEFAULT 0,
  estoque_minimo INTEGER DEFAULT 10,
  tamanho TEXT,
  descricao TEXT,
  imagem TEXT,
  ativo BOOLEAN DEFAULT 1,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================
-- TABELA: movimentacoes_estoque (histórico)
-- ============================================================
CREATE TABLE IF NOT EXISTS movimentacoes_estoque (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  produto_id INTEGER NOT NULL,
  tipo TEXT NOT NULL, -- 'entrada', 'saida', 'ajuste'
  quantidade INTEGER NOT NULL,
  estoque_antes INTEGER NOT NULL,
  estoque_depois INTEGER NOT NULL,
  motivo TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  
  FOREIGN KEY (produto_id) REFERENCES produtos(id)
);

-- ============================================================
-- ÍNDICES
-- ============================================================
CREATE INDEX IF NOT EXISTS idx_produtos_categoria ON produtos(categoria);
CREATE INDEX IF NOT EXISTS idx_produtos_ativo ON produtos(ativo);
CREATE INDEX IF NOT EXISTS idx_produtos_estoque ON produtos(estoque);
CREATE INDEX IF NOT EXISTS idx_movimentacoes_produto ON movimentacoes_estoque(produto_id);
CREATE INDEX IF NOT EXISTS idx_movimentacoes_created ON movimentacoes_estoque(created_at DESC);

-- ============================================================
-- DADOS INICIAIS
-- ============================================================

-- Produtos de exemplo
INSERT OR IGNORE INTO produtos (id, nome, categoria, preco, estoque, estoque_minimo, tamanho, descricao, imagem, ativo) VALUES
  (1, 'Heineken Lata', 'cerveja', 4.99, 100, 20, '350ml', 'Cerveja Heineken Lata 350ml', 'https://via.placeholder.com/300?text=Heineken', 1),
  (2, 'Brahma Lata', 'cerveja', 3.49, 150, 30, '350ml', 'Cerveja Brahma Lata 350ml', 'https://via.placeholder.com/300?text=Brahma', 1),
  (3, 'Stella Artois', 'cerveja', 5.99, 80, 15, '330ml', 'Cerveja Stella Artois 330ml', 'https://via.placeholder.com/300?text=Stella', 1),
  (4, 'Budweiser', 'cerveja', 4.49, 120, 25, '350ml', 'Cerveja Budweiser Lata 350ml', 'https://via.placeholder.com/300?text=Budweiser', 1),
  (5, 'Corona', 'cerveja', 6.99, 60, 15, '330ml', 'Cerveja Corona Long Neck', 'https://via.placeholder.com/300?text=Corona', 1),
  (6, 'Coca-Cola Lata', 'refrigerante', 5.50, 200, 40, '350ml', 'Refrigerante Coca-Cola Lata 350ml', 'https://via.placeholder.com/300?text=Coca-Cola', 1),
  (7, 'Guaraná Antarctica', 'refrigerante', 4.99, 150, 30, '350ml', 'Refrigerante Guaraná Antarctica Lata 350ml', 'https://via.placeholder.com/300?text=Guarana', 1),
  (8, 'Fanta Laranja', 'refrigerante', 4.99, 100, 25, '350ml', 'Refrigerante Fanta Laranja Lata 350ml', 'https://via.placeholder.com/300?text=Fanta', 1),
  (9, 'Sprite', 'refrigerante', 4.99, 90, 25, '350ml', 'Refrigerante Sprite Lata 350ml', 'https://via.placeholder.com/300?text=Sprite', 1),
  (10, 'Chopp Brahma', 'chopp', 12.00, 50, 10, '500ml', 'Chopp Brahma 500ml', 'https://via.placeholder.com/300?text=Chopp+Brahma', 1),
  (11, 'Chopp Heineken', 'chopp', 15.00, 30, 10, '500ml', 'Chopp Heineken 500ml', 'https://via.placeholder.com/300?text=Chopp+Heineken', 1),
  (12, 'Água Mineral', 'agua', 2.50, 300, 50, '500ml', 'Água Mineral 500ml', 'https://via.placeholder.com/300?text=Agua', 1),
  (13, 'Red Bull', 'energetico', 9.99, 80, 20, '250ml', 'Energético Red Bull 250ml', 'https://via.placeholder.com/300?text=RedBull', 1),
  (14, 'Skol Lata', 'cerveja', 3.29, 180, 40, '350ml', 'Cerveja Skol Lata 350ml', 'https://via.placeholder.com/300?text=Skol', 1),
  (15, 'Pepsi Lata', 'refrigerante', 4.50, 110, 30, '350ml', 'Refrigerante Pepsi Lata 350ml', 'https://via.placeholder.com/300?text=Pepsi', 1);

-- ============================================================
-- TRIGGERS
-- ============================================================

-- Atualizar updated_at automaticamente
CREATE TRIGGER IF NOT EXISTS produtos_updated_at
AFTER UPDATE ON produtos
BEGIN
  UPDATE produtos SET updated_at = CURRENT_TIMESTAMP WHERE id = NEW.id;
END;

-- ============================================================
-- VIEWS ÚTEIS
-- ============================================================

-- View: Produtos com estoque baixo
CREATE VIEW IF NOT EXISTS v_estoque_baixo AS
SELECT 
  p.id,
  p.nome,
  p.categoria,
  p.estoque,
  p.estoque_minimo,
  (p.estoque_minimo - p.estoque) as faltam,
  p.preco
FROM produtos p
WHERE p.ativo = 1 AND p.estoque <= p.estoque_minimo
ORDER BY faltam DESC;

-- View: Resumo por categoria
CREATE VIEW IF NOT EXISTS v_resumo_categorias AS
SELECT 
  categoria,
  COUNT(*) as total_produtos,
  SUM(estoque) as estoque_total,
  SUM(CASE WHEN estoque <= estoque_minimo THEN 1 ELSE 0 END) as produtos_baixo_estoque
FROM produtos
WHERE ativo = 1
GROUP BY categoria;

-- ============================================================
-- FIM DO SCHEMA
-- ============================================================
