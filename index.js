
const express = require('express');
const fs = require('fs');//modulo nativo do node para ler e escrever
const app = express();
//middleware: diz para o express entender arquivos json
app.use(express.json());

//nossa primeira rota
app.get('/', (req, res) => {
    res.send('api de alunos rodando com sucesso!')
});

//Liga o servidor na porta 3000
app.listen(3000, () => {
    console.log('Servidor rodando na em http://localhost:3000')});