
const express  = require('express');
const fetch    = require('node-fetch');
const FormData = require('form-data');
const cors     = require('cors');
const path     = require('path');

const app  = express();
const PORT = 3000;
const BASE = 'https://jcf.promosysweb.com/services';

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname)));

async function pp(url, body) {
  const fd = new FormData();
  for (const [k, v] of Object.entries(body)) {
    if (v != null) fd.append(k, String(v));
  }
  const r = await fetch(url, { method: 'POST', body: fd });
  const t = await r.text();
  try { return JSON.parse(t); } catch(e) { return { Code: 'ERR', Msg: t }; }
}

// Token
app.post('/api/token', async (req, res) => {
  try {
    res.json(await pp(BASE + '/token.php', {
      usuario: req.body.usuario,
      senha: req.body.senha
    }));
  } catch(e) { res.status(500).json({ Code: 'ERR', Msg: e.message }); }
});

// Lista benefícios do CPF
app.post('/api/beneficios', async (req, res) => {
  try {
    res.json(await pp(BASE + '/beneficios.php', {
      token: req.body.token,
      cpf: req.body.cpf
    }));
  } catch(e) { res.status(500).json({ Code: 'ERR', Msg: e.message }); }
});

// Consulta por CPF (offline)
app.post('/api/consulta/cpf', async (req, res) => {
  try {
    res.json(await pp(BASE + '/consultaCpfOffline.php', {
      token: req.body.token,
      cpf: req.body.cpf
    }));
  } catch(e) { res.status(500).json({ Code: 'ERR', Msg: e.message }); }
});

// Consulta por benefício
app.post('/api/consulta/beneficio', async (req, res) => {
  try {
    const url = req.body.modo === 'online'
      ? BASE + '/consulta.php'
      : BASE + '/consultaOffline.php';
    res.json(await pp(url, {
      token: req.body.token,
      beneficio: req.body.beneficio
    }));
  } catch(e) { res.status(500).json({ Code: 'ERR', Msg: e.message }); }
});

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.listen(PORT, () => {
  console.log('');
  console.log('  ╔══════════════════════════════════════╗');
  console.log('  ║   CJ2 Tech — Proxy Promosys          ║');
  console.log('  ╚══════════════════════════════════════╝');
  console.log('');
  console.log('  Servidor rodando em http://localhost:' + PORT);
  console.log('  Acesse o sistema em http://localhost:' + PORT + '/sistema-inss-cj2.html');
  console.log('');
  console.log('  Para parar: Ctrl + C');
  console.log('');
});
