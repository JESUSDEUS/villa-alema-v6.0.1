# 🚀 Villa Alemã™ v6.0.1 - Versão WhatsApp + Database

## 🎯 O Melhor dos Dois Mundos

Combina a **simplicidade da v6.0** com o **poder da v5.0.1**:

- ✅ **WhatsApp** - Pedidos manuais (sem pagamento online)
- ✅ **Cloudflare D1** - Database robusto e gratuito
- ✅ **Admin Simplificado** - Gestão prática de produtos
- ✅ **100% Gratuito** - Sem custos mensais
- ✅ **Deploy Rápido** - 20 minutos

---

## 📦 Arquivos (8 total)

### Backend (3):
1. **schema-v6.0.1.sql** - Database D1 simplificado
2. **functions-api-produtos-v6.0.1.js** - API pública
3. **functions-api-admin-v6.0.1.js** - API admin

### Frontend (2):
4. **index-v6.0.1.html** - Loja completa
5. **admin-v6.0.1.html** - Painel admin simplificado

### Documentação (3):
6. **README-v6.0.1.md** - Este arquivo
7. **DEPLOY-v6.0.1.md** - Guia de deploy
8. **PRATICAS-ADMIN.md** - Práticas administrativas

---

## 🏗️ Arquitetura

```
┌─────────────────────────────┐
│  Cloudflare D1 Database     │
│  - produtos (15 exemplos)   │
│  - movimentacoes_estoque    │
└──────────────┬──────────────┘
               ↓
┌──────────────────────────────┐
│  Cloudflare Pages Functions  │
│  - /api/produtos (público)   │
│  - /api/admin (gestão)       │
└──────────────┬───────────────┘
               ↓
┌──────────────────────────────┐
│  Frontend                    │
│  - index.html (loja)         │
│  - admin.html (gestão)       │
└──────────────┬───────────────┘
               ↓
┌──────────────────────────────┐
│  WhatsApp                    │
│  - Pedidos formatados        │
└──────────────────────────────┘
```

---

## ✨ Features

### Loja (index.html):
- ✅ Catálogo do D1 Database
- ✅ Filtros por categoria
- ✅ Carrinho de compras
- ✅ Botão flutuante
- ✅ Modal bottom-sheet
- ✅ **WhatsApp direto** (sem pagamento)
- ✅ Responsivo mobile

### Admin (admin.html):
- ✅ **Dashboard com estatísticas**
  - Total de produtos
  - Alertas de estoque baixo
  - Valor total em estoque
- ✅ **CRUD de Produtos**
  - Criar novos produtos
  - Editar preços e detalhes
  - Excluir produtos (soft delete)
- ✅ **Gestão de Estoque**
  - Ajuste rápido (+/-)
  - Histórico de movimentações
  - Alertas automáticos
- ✅ **Interface Simples**
  - Sem login (por enquanto)
  - Tabelas claras
  - Ações diretas

---

## 💰 Custos

| Serviço | Custo | Limite Free |
|---------|-------|-------------|
| Cloudflare D1 | R$ 0,00 | 5GB storage |
| Cloudflare Pages | R$ 0,00 | Ilimitado |
| Cloudflare Functions | R$ 0,00 | 100k req/dia |
| WhatsApp | R$ 0,00 | Ilimitado |
| **TOTAL** | **R$ 0,00/mês** | ✅ |

---

## 🚀 Deploy (20 min)

### 1. Criar Database (5 min)
```bash
wrangler d1 create villa-alema-db
```

Copiar o `database_id`

### 2. Aplicar Schema (2 min)
```bash
wrangler d1 execute villa-alema-db --file=schema-v6.0.1.sql
```

### 3. Criar Projeto Pages (3 min)
```bash
# No GitHub, criar repo villa-alema
# Fazer upload dos arquivos:
# - index-v6.0.1.html → index.html
# - admin-v6.0.1.html → admin.html
# - functions/api/produtos.js
# - functions/api/admin.js
```

### 4. Configurar Cloudflare Pages (5 min)
```
1. Dashboard → Workers & Pages → Create
2. Connect to Git → Selecionar repo
3. Build settings:
   - Framework: None
   - Build command: (vazio)
   - Output directory: /
4. D1 Bindings:
   - Variable name: DB
   - D1 database: villa-alema-db
5. Deploy!
```

### 5. Configurar WhatsApp (2 min)
Editar `index.html` linha ~390:
```javascript
const WHATSAPP_NUMBER = '5517991294463'; // SEU NÚMERO
```

### 6. Testar (3 min)
- ✅ Abrir loja: `https://seu-projeto.pages.dev`
- ✅ Abrir admin: `https://seu-projeto.pages.dev/admin.html`
- ✅ Adicionar produto no carrinho
- ✅ Enviar para WhatsApp

---

## 📋 Estrutura de Pastas

```
villa-alema-v6.0.1/
├── index.html                    ← Loja
├── admin.html                    ← Admin
├── functions/
│   └── api/
│       ├── produtos.js           ← API pública
│       └── admin.js              ← API admin
├── database/
│   └── schema-v6.0.1.sql        ← Schema D1
└── docs/
    ├── README-v6.0.1.md
    ├── DEPLOY-v6.0.1.md
    └── PRATICAS-ADMIN.md
```

---

## 🔄 Comparação de Versões

| Feature | v6.0 | v6.0.1 ⭐ | v5.0.1 |
|---------|------|----------|--------|
| **Pedidos** | WhatsApp | WhatsApp | PagBank |
| **Database** | Sheets | D1 ✅ | D1 |
| **Admin** | Manual | Painel ✅ | Completo |
| **Pagamento** | Manual | Manual | Automático |
| **Emails** | Não | Não | Sim |
| **Complexidade** | Baixa | Média ✅ | Alta |
| **Setup** | 20 min | 20 min ✅ | 60 min |
| **Arquivos** | 3 | 8 ✅ | 14 |
| **Custo** | R$ 0 | R$ 0 ✅ | R$ 0 + taxas |

---

## 📱 Mensagem WhatsApp

```
*🍺 NOVO PEDIDO - Villa Alemã™*

*Itens:*
• Heineken Lata (350ml) - 6x - R$ 29,94
• Coca-Cola Lata (350ml) - 4x - R$ 22,00

*TOTAL: R$ 51,94*

_Enviado via site Villa Alemã™_
```

---

## 🛡️ Práticas Administrativas

### Diariamente:
1. ✅ Verificar estoque baixo (dashboard)
2. ✅ Ajustar preços se necessário
3. ✅ Processar pedidos do WhatsApp

### Semanalmente:
1. ✅ Repor estoque baixo
2. ✅ Adicionar novos produtos
3. ✅ Revisar produtos inativos

### Mensalmente:
1. ✅ Analisar produtos mais vendidos
2. ✅ Revisar estoque mínimo
3. ✅ Atualizar imagens/descrições

Ver mais em: **PRATICAS-ADMIN.md**

---

## 🔐 Segurança

### Atual (Básico):
- ✅ API pública (produtos)
- ⚠️ Admin sem senha (só você sabe o link)

### Melhorias Futuras:
- [ ] Login simples com senha
- [ ] Auth com Cloudflare Access
- [ ] Rate limiting

**Dica:** Não divulgar link `/admin.html` publicamente!

---

## 🎯 Quando Usar v6.0.1?

### ✅ Ideal Para:
- Negócio pequeno/médio
- Quer database robusto
- Não precisa pagamento online
- Quer admin simples
- Prefere WhatsApp manual

### ❌ Não Recomendado Para:
- Alto volume de pedidos
- Precisa pagamento automático
- Precisa emails automáticos
- Precisa sistema completo

**Neste caso, use v5.0.1!**

---

## 🆙 Upgrade Path

### De v6.0.1 para v5.0.1:
Se crescer e precisar de:
- Pagamento automático PagBank
- Emails automáticos
- Sistema completo

**Migração:** Seus produtos já estão no D1! Só adicionar:
- Tabelas de pedidos
- Functions de pagamento
- Email service

---

## 📞 Suporte

**Versão:** v6.0.1  
**Nome:** WhatsApp + Database Edition  
**Status:** ✅ Produção  
**Arquivos:** 8 totais  
**Custo:** R$ 0,00/mês  

---

## 🎁 Produtos Inclusos (15)

O schema vem com 15 produtos de exemplo:
- 5 Cervejas (Heineken, Brahma, Stella, Budweiser, Skol, Corona)
- 4 Refrigerantes (Coca-Cola, Guaraná, Fanta, Pepsi, Sprite)
- 2 Chopps (Brahma, Heineken)
- 1 Água Mineral
- 1 Red Bull
- 2 Outros

**Editáveis via admin!**

---

**Sistema v6.0.1 Completo e Funcional!** 🚀
