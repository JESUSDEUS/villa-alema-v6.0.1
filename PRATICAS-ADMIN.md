# 🛡️ Práticas Administrativas - Villa Alemã™ v6.0.1

## Guia Prático para Gestão Diária

---

## 📊 Dashboard - O Que Significa

### Estatísticas:

**Total Produtos:**
- Produtos ativos no sistema
- Não conta produtos excluídos
- Ideal: manter sempre atualizado

**Estoque Baixo:**
- Produtos no limite mínimo
- ⚠️ Se > 5: repor urgente
- ⚠️ Se > 10: revisar estoque mínimo

**Valor em Estoque:**
- Quanto você tem investido
- Soma: preço × estoque de cada item
- Útil para planejamento financeiro

---

## 🔄 Rotinas Recomendadas

### ☀️ Diariamente (5-10 min)

#### Manhã:
1. ✅ Abrir `/admin.html`
2. ✅ Verificar alertas de estoque baixo
3. ✅ Anotar produtos para repor

#### Durante o Dia:
4. ✅ Processar pedidos WhatsApp
5. ✅ Dar baixa manual no estoque

#### Noite:
6. ✅ Revisar estoque após vendas
7. ✅ Preparar pedido reposição (se necessário)

---

### 📅 Semanalmente (15-20 min)

#### Segunda-feira:
1. ✅ Repor estoque baixo
2. ✅ Ajustar estoque mínimo se necessário
3. ✅ Verificar produtos sem movimento

#### Sexta-feira:
4. ✅ Revisar preços (concorrência)
5. ✅ Planejar promoções fim de semana
6. ✅ Adicionar novos produtos (se houver)

---

### 📆 Mensalmente (30-45 min)

1. ✅ Analisar produtos mais vendidos
2. ✅ Desativar produtos sem venda
3. ✅ Atualizar imagens
4. ✅ Revisar descrições
5. ✅ Backup database
6. ✅ Revisar estoque mínimo global

---

## 📦 Gestão de Produtos

### Quando Criar Novo Produto:

#### Informações Essenciais:
```
Nome: Claro e descritivo
Categoria: Escolher corretamente
Preço: Considerar margem
Estoque Inicial: Quantidade real
Estoque Mínimo: Baseado em vendas
Tamanho: Sempre incluir
Imagem: URL válida
```

#### Exemplo Bom:
```
Nome: Heineken Lata
Categoria: cerveja
Preço: 4.99
Estoque: 100
Estoque Mínimo: 20
Tamanho: 350ml
Imagem: https://...
```

#### Exemplo Ruim:
```
Nome: Heineken
Categoria: cerveja
Preço: 5
Estoque: 10
Estoque Mínimo: 5
Tamanho: (vazio)
Imagem: (vazio)
```

---

### Definir Estoque Mínimo:

**Fórmula Simples:**
```
Estoque Mínimo = Vendas/Semana × 2
```

**Exemplos:**
- Vende 10 Heineken/semana → Mínimo: 20
- Vende 30 Coca-Cola/semana → Mínimo: 60
- Vende 5 Red Bull/semana → Mínimo: 10

**Ajustar conforme:**
- Tempo de reposição do fornecedor
- Sazonalidade (verão = maior)
- Promoções planejadas

---

## 📊 Controle de Estoque

### Ajuste Manual - Quando Usar:

#### ✅ Entrada (+):
- Chegou mercadoria do fornecedor
- Encontrou produtos não contabilizados
- Devolução de cliente
- Correção de erro

#### ✅ Saída (-):
- Venda via WhatsApp
- Produto vencido/danificado
- Consumo interno
- Correção de erro

### Como Ajustar:

#### Entrada de 50 unidades:
```
Produto: Brahma Lata
Quantidade: +50
(sistema calcula: 100 → 150)
```

#### Saída de 10 unidades:
```
Produto: Coca-Cola
Quantidade: -10
(sistema calcula: 80 → 70)
```

#### Correção de Inventário:
```
Estoque no sistema: 45
Contagem física: 40
Ajuste: -5
```

---

## 💰 Gestão de Preços

### Quando Revisar Preços:

#### Semanalmente:
- ✅ Verificar concorrência
- ✅ Ajustar se necessário

#### Mensalmente:
- ✅ Atualizar inflação
- ✅ Revisar margem

#### Sempre:
- ✅ Ao receber nova tabela fornecedor
- ✅ Em promoções

### Margem Recomendada:

```
Custo Fornecedor: R$ 3,00
Margem: 40-60%
Preço Venda: R$ 4,20 - R$ 4,80
```

**Arredondar para:** R$ 4,49 ou R$ 4,99

---

## 📱 Processar Pedidos WhatsApp

### Fluxo Ideal:

#### 1. Receber Pedido:
```
Cliente envia via site
Mensagem formatada chega
```

#### 2. Confirmar:
```
Você: "Olá! Pedido confirmado!
Total: R$ XX,XX
Endereço: [conferir]
Forma pagamento: [dinheiro/pix]
Entrega: [tempo estimado]"
```

#### 3. Dar Baixa no Estoque:
```
Abrir admin.html
Ir em "Ajuste Rápido"
Para cada item: quantidade negativa
Exemplo: Heineken 6x → -6
```

#### 4. Preparar Entrega:
```
Separar produtos
Conferir pedido
Entregar
```

---

## ⚠️ Alertas de Estoque

### O Que Fazer Quando Aparecer:

#### Estoque Baixo (1-3 produtos):
```
✅ Fazer pedido ao fornecedor
✅ Estimar chegada
✅ Avisar clientes se acabar
```

#### Estoque Baixo (4-10 produtos):
```
⚠️ Pedido urgente
⚠️ Revisar estoque mínimo
⚠️ Verificar vendas anormais
```

#### Estoque Baixo (10+ produtos):
```
🚨 Problema sério!
🚨 Revisar processo
🚨 Ajustar todos os mínimos
```

---

## 📸 Imagens dos Produtos

### Boas Práticas:

#### Qualidade:
- ✅ Alta resolução
- ✅ Fundo limpo/branco
- ✅ Produto centralizado
- ✅ Boa iluminação

#### Tamanho:
- ✅ 800x800px mínimo
- ✅ 1200x1200px ideal
- ✅ Quadrado (1:1)

#### Fontes Gratuitas:
- Unsplash
- Pexels
- Fornecedor (solicitar)
- Foto própria (celular bom)

#### Formato URL:
```
✅ https://i.imgur.com/abc123.jpg
✅ https://via.placeholder.com/800
❌ C:\Users\Fotos\cerveja.jpg
```

---

## 🔍 Análise de Vendas

### Produtos Mais Vendidos:

#### Como Identificar:
```
1. Observar ajustes de estoque
2. Produtos com maior saída
3. Anotar semanalmente
```

#### O Que Fazer:
- ✅ Aumentar estoque mínimo
- ✅ Garantir sempre disponível
- ✅ Considerar promoção combo
- ✅ Negociar melhor preço c/ fornecedor

### Produtos Parados:

#### Como Identificar:
```
1. Estoque não muda
2. Nenhuma venda em 30 dias
```

#### O Que Fazer:
- ⚠️ Fazer promoção
- ⚠️ Reduzir preço
- ⚠️ Desativar se não vender
- ⚠️ Não repor estoque

---

## 🎯 Metas Sugeridas

### Curto Prazo (1 mês):
- [ ] Zero produtos esgotados
- [ ] Máximo 3 alertas estoque baixo
- [ ] 100% pedidos processados

### Médio Prazo (3 meses):
- [ ] 20+ produtos ativos
- [ ] Estoque mínimo otimizado
- [ ] Processo ajustes automático

### Longo Prazo (6 meses):
- [ ] Sistema rodando sozinho
- [ ] Upgrade para v5.0.1 (se crescer)
- [ ] Domínio próprio

---

## 📋 Checklist Semanal

### Segunda-feira:
- [ ] Verificar alertas
- [ ] Repor estoque
- [ ] Planejar semana

### Quarta-feira:
- [ ] Revisar vendas
- [ ] Ajustar preços
- [ ] Atualizar produtos

### Sexta-feira:
- [ ] Backup database
- [ ] Conferir estoque físico
- [ ] Preparar fim de semana

---

## 💡 Dicas de Ouro

### Estoque:
1. **Conte fisicamente** mensalmente
2. **Fotografe** entregas do fornecedor
3. **Anote** tudo que sai

### Preços:
1. **Pesquise** concorrência sempre
2. **Calcule** margem antes de mudar
3. **Arredonde** para .49 ou .99

### Admin:
1. **Acesse** pelo menos 1x/dia
2. **Atualize** em tempo real
3. **Não divulgue** link admin

### WhatsApp:
1. **Responda** rápido
2. **Confirme** sempre endereço
3. **Dê baixa** no estoque logo

---

## 🚀 Próximos Passos

### Quando Crescer:

#### Sinais:
- 20+ pedidos/dia
- Estoque > 50 itens diferentes
- Precisa automatizar

#### Migrar para v5.0.1:
- ✅ Pagamento automático PagBank
- ✅ Emails automáticos
- ✅ Sistema completo
- ✅ Seus produtos já estão no D1!

---

**Gestão Simples = Negócio Saudável!** 💚
