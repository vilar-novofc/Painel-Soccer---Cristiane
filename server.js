// server.js - VN Gestor • Vilar Novo FC • Cristiane
const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// ✅ LINK NOVO
const URL_PLANILHA = "https://script.google.com/macros/s/AKfycbx4QPXCazaOIyPiqsd_3eOcEzCca_SJ-aBL2fpaFMwfr_-CoznpE1ZTwN6jO4DiBMyT/exec";
const URL_EXCEL_SHEETS = "https://docs.google.com/spreadsheets/d/1U4uB3hFz7w2b1g0Z2X3Y4Z5A6B7C8D9E0F";

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname)));

app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'painel-tia.html')));
app.get('/painel', (req, res) => res.sendFile(path.join(__dirname, 'painel-tia.html')));

app.get('/api/status', (req, res) => {
  res.json({ ok: true, projeto: "VN Gestor - Vilar Novo FC", coordenacao: "Cristiane", mensagem: "Servidor rodando! 🦅⚽" });
});

app.get('/api/alunos', async (req, res) => {
  try {
    const resposta = await fetch(URL_PLANILHA + "?v=" + Date.now());
    const dados = await resposta.json();
    return res.json({ ok: true, alunos: dados.alunos || [] });
  } catch (erro) {
    return res.status(500).json({ ok: false, erro: "Não conseguiu buscar no Excel" });
  }
});

app.listen(PORT, () => {
  console.log(`\n🦅 VN GESTOR rodando!`);
  console.log(`👩‍💼 Painel da Cristiane: http://localhost:${PORT}`);
  console.log(`📊 API: http://localhost:${PORT}/api/alunos\n`);
});