# CJ2 Tech — Sistema INSS

## Por que esse servidor é necessário?

O browser bloqueia chamadas diretas do HTML para a API Promosys (problema de CORS).
Este servidor Node.js faz a ponte: o HTML chama `localhost:3000`, o servidor chama a Promosys.

---

## Instalação (fazer só uma vez)

### 1. Instalar Node.js (se não tiver)
Baixe em: https://nodejs.org/  
Versão recomendada: 18 LTS ou superior

### 2. Instalar dependências
Abra o terminal/prompt **dentro da pasta** `cj2-inss/` e rode:
```
npm install
```

---

## Iniciar o sistema

```
node server.js
```

Você verá:
```
  ✅ Servidor rodando em http://localhost:3000
  🌐 Acesse o sistema em http://localhost:3000/sistema-inss-cj2.html
```

Abra o navegador em: **http://localhost:3000/sistema-inss-cj2.html**

---

## Estrutura de arquivos

```
cj2-inss/
  server.js                ← Servidor proxy (não mexer)
  package.json             ← Dependências
  sistema-inss-cj2.html    ← Sistema principal
  bg-login/
    bg.jpg                 ← Imagem de fundo do login (opcional)
  README.md
```

---

## Configurar credenciais

1. Faça login com `admin / admin`
2. Clique em **⚙️ Admin** → aba **🔌 API Promosys**
3. Preencha: Tag Empresa, Usuário e Senha
4. Clique **Salvar** → **Testar Conexão**

---

## Trocar porta (opcional)

```
PORT=8080 node server.js
```

---

## Produção (VPS/servidor)

Se for hospedar em um servidor, instale o PM2 para manter rodando:

```
npm install -g pm2
pm2 start server.js --name cj2-inss
pm2 save
pm2 startup
```

O sistema ficará acessível pelo IP do servidor na porta 3000.
Para usar um domínio, configure um proxy reverso com Nginx.
