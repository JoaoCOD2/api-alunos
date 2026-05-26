const express = require('express');
const fs = require('fs');
const app = express(); 

app.use(express.json());

app.get('/', (req, res) => {
    res.send('api de alunos rodando com sucesso!')
});

app.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000');
});