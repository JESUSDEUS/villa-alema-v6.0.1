# 🚀 Deploy Villa Alemã™ v6.0.1

## Passo-a-Passo Completo (20 minutos)

---

## 📋 Pré-requisitos

- [ ] Conta Cloudflare (gratuita)
- [ ] Conta GitHub (gratuita)
- [ ] Node.js instalado (para Wrangler)
- [ ] Número WhatsApp para receber pedidos

---

## 1️⃣ Preparar Arquivos (5 min)

### Criar Repositório GitHub:
```bash
# No GitHub, criar novo repositório
Nome: villa-alema
Visibilidade: Private ou Public
```

### Organizar Arquivos:
```
villa-alema/
├── index.html                    ← Renomear index-v6.0.1.html
├── admin.html                    ← Renomear admin-v6.0.1.html
└── functions/
    └── api/
        ├── produtos.js           ← Renomear functions-api-produtos-v6.0.1.js
        └── admin.js              ← Renomear functions-api-admin-v6.0.1.js
```

### Configurar WhatsApp:
Editar `index.html`:
```javascript
// Linha ~390
const WHATSAPP_NUMBER = '5517991294463'; // ← SEU NÚMERO
```

### Fazer Upload:
```bash
git add .
git commit -m "Initial commit v6.0.1"
git push origin main
```

---

## 2️⃣ Criar Database D1 (5 min)

### Instalar Wrangler:
```bash
npm install -g wrangler
wrangler login
```

### Criar Database:
```bash
wrangler d1 create villa-alema-db
```

**Copiar o `database_id` que aparecer!**

Exemplo:
```
✅ Successfully created DB 'villa-alema-db'

[[d1_databases]]
binding = "DB"
database_name = "villa-alema-db"
database_id = "abc123-def456-ghi789"  ← COPIAR ESTE ID
```

### Aplicar Schema:
```bash
wrangler d1 execute villa-alema-db --file=schema-v6.0.1.sql
```

**Deve aparecer:**
```
✅ Executed schema-v6.0.1.sql successfully
```

### Testar Database:
```bash
wrangler d1 execute villa-alema-db \
  --command="SELECT COUNT(*) as total FROM produtos"
```

**Deve retornar: 15 produtos**

---

## 3️⃣ Deploy no Cloudflare Pages (10 min)

### Acessar Dashboard:
1. https://dash.cloudflare.com
2. Workers & Pages
3. Create application
4. Pages
5. Connect to Git

### Conectar GitHub:
1. Authorize Cloudflare Pages
2. Selecionar repositório: **villa-alema**
3. Begin setup

### Configurar Build:
```
Project name: villa-alema (ou seu nome)
Production branch: main
Framework preset: None
Build command: (deixar vazio)
Build output directory: /
Root directory: (deixar vazio)
```

### Configurar D1 Binding:
**IMPORTANTE!** Antes de "Save and Deploy":

1. Scroll até "Environment variables"
2. Adicionar **D1 Bindings**:
   ```
   Variable name: DB
   D1 database: villa-alema-db
   ```
3. Clicar em "Add binding"

### Deploy:
1. **Save and Deploy**
2. Aguardar build (~2 min)
3. Ver mensagem: ✅ Success!

### Copiar URL:
```
https://villa-alema.pages.dev
```

---

## 4️⃣ Testar (5 min)

### Loja:
1. Abrir: `https://seu-projeto.pages.dev`
2. ✅ Ver 15 produtos
3. ✅ Filtrar por categoria
4. ✅ Adicionar ao carrinho
5. ✅ Clicar em WhatsApp
6. ✅ Verificar mensagem formatada

### Admin:
1. Abrir: `https://seu-projeto.pages.dev/admin.html`
2. ✅ Ver dashboard (15 produtos)
3. ✅ Criar novo produto
4. ✅ Editar produto existente
5. ✅ Ajustar estoque
6. ✅ Ver alertas (se houver)

---

## 5️⃣ Configurações Adicionais (Opcional)

### Domínio Personalizado:
1. Pages → Configurações
2. Custom domains
3. Add domain: `www.villaalema.com.br`
4. Seguir instruções DNS

### Preview Deployments:
- Cada commit = deploy preview
- Ver em: Deployments → Preview

### Logs e Analytics:
- Analytics → Web Analytics
- Monitorar visitas e erros

---

## 🔧 Troubleshooting

### Erro: "DB is not defined"
**Causa:** D1 Binding não configurado  
**Solução:**
```
1. Settings → Functions
2. D1 database bindings
3. Add binding:
   - Variable name: DB
   - D1 database: villa-alema-db
4. Redeploy
```

### Erro: "Failed to fetch products"
**Causa:** Schema não aplicado  
**Solução:**
```bash
wrangler d1 execute villa-alema-db --file=schema-v6.0.1.sql
```

### Produtos não aparecem:
**Verificar:**
```bash
wrangler d1 execute villa-alema-db \
  --command="SELECT * FROM produtos WHERE ativo = 1"
```

### WhatsApp não abre:
**Verificar:**
- Número no formato: `5517991294463` (55 + DDD + número)
- Sem espaços, parênteses ou hífens
- Incluir código do país (55)

---

## 📱 Estrutura do Número WhatsApp

```
Formato: 5517991294463

55   = Código do Brasil
17   = DDD
99129 = Prefixo
4463  = Número
```

**Sempre 13 dígitos para celular com 9!**

---

## 🔐 Segurança do Admin

### Por Enquanto:
- Admin não tem senha
- Apenas você sabe o link `/admin.html`

### Recomendações:
1. ✅ Não divulgar link publicamente
2. ✅ Não adicionar em menu do site
3. ✅ Salvar como favorito privado
4. ⚠️ Considerar Cloudflare Access (futuro)

### Cloudflare Access (Opcional):
```
1. Zero Trust → Access
2. Applications → Add
3. Proteger /admin.html
4. Exigir email ou PIN
```

---

## 📊 Monitoramento

### Verificar Diariamente:
- [ ] Estoque baixo (dashboard)
- [ ] Pedidos WhatsApp
- [ ] Erros (Analytics)

### Verificar Semanalmente:
- [ ] Backup database
- [ ] Produtos inativos
- [ ] Preview deployments

### Backup Database:
```bash
wrangler d1 export villa-alema-db --output=backup.sql
```

---

## 🔄 Atualizações Futuras

### Atualizar Produtos:
```
1. Admin → Criar/Editar
2. Ou via Wrangler:
   wrangler d1 execute villa-alema-db \
     --command="INSERT INTO produtos (...)"
```

### Atualizar Code:
```bash
git add .
git commit -m "Update products"
git push origin main
# Deploy automático!
```

### Adicionar Features:
- Ver v5.0.1 para upgrade
- Ou customizar APIs

---

## ✅ Checklist Final

Deploy Completo:
- [ ] Database D1 criado
- [ ] Schema aplicado (15 produtos)
- [ ] GitHub configurado
- [ ] Pages deployed
- [ ] D1 Binding configurado
- [ ] WhatsApp número correto
- [ ] Loja funcionando
- [ ] Admin funcionando
- [ ] Pedido teste enviado

Pronto! ✅ Sistema 100% operacional!

---

**Dúvidas?** Revisar README-v6.0.1.md
