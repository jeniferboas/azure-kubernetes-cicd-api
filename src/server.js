const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Rota principal
app.get('/', (req, res) => {
  res.json({
    projeto: "Azure DevOps Profissional",
    status: "Online",
    tecnologias: ["Docker", "Kubernetes", "Azure Pipelines"],
    timestamp: new Date().toISOString()
  });
});

// Rota de Health Check (Importante para o Kubernetes)
app.get('/health', (req, res) => {
  res.status(200).send('Healthy');
});

app.listen(PORT, () => {
  console.log(`API rodando na porta ${PORT}`);
});