const express = require("express");
const router = express.Router();

let alunos = [
    {
        id: 1, 
        nome: "Roberto Pinto Ronaldo",
        email: "Roberto.Pinto01@gmail.com"
    },
    {
        id: 2, 
        nome: "Sevenaldo Rogerio Bandeira",
        email: "Sevenaldo.Bandeira32@gmail.com"
    },
    {
        id: 3, 
        nome: "Olavo Leite Ronaldo Carioca",
        email: "Olavo.Leite67@gmail.com"
    }
];

// Rota para mostrar todos os alunos
router.get("/", (req, res) => {
    res.status(200).json(alunos);
});

// Rota por ID
router.get("/:id", (req, res) => {
    let id = Number(req.params.id);
    // Alterado o nome da variável local para "alunoEncontrado"
    let aluno = alunos.find(a => a.id === id);

    if (!aluno) {
        return res.status(404).json({
            mensagem: 'Aluno não encontrado'
        });
    }

    res.status(200).json(aluno);
});

// Rota para salvar (POST)
router.post("/", (req, res) => {
    let { nome, email } = req.body;

    if (!nome) {
        return res.status(400).json({
            mensagem: "O nome é obrigatório"
        });
    }

    let novoRegistro = {
        id: alunos.length > 0 ? alunos[alunos.length - 1].id + 1 : 1,
        nome,
        email
    };

    alunos.push(novoRegistro);
    res.status(201).json(novoRegistro);
});

// Rota para editar (PUT)
router.put("/:id", (req, res) => {
    let id = Number(req.params.id);
    // Alterado o nome da variável local para "alunoEncontrado"
    let aluno = alunos.find(a => a.id === id);
    let { nome, email } = req.body;

    if (!aluno) {
        return res.status(404).json({
            mensagem: 'Aluno não encontrado'
        });
    }

    if (nome) aluno.nome = nome;
    if (email) aluno.email = email;

    res.status(200).json({
        mensagem: "Aluno atualizado",
        aluno: aluno
    });
});

// Rota para excluir registro (DELETE)
router.delete("/:id", (req, res) => {
    let id = Number(req.params.id);
    
    let indice = alunos.findIndex((a) => a.id === id);

    if (indice === -1) {
        return res.status(404).json({
            mensagem: "Aluno não encontrado"
        });
    }

    alunos.splice(indice, 1);

    res.status(200).json({ mensagem: "Aluno removido com sucesso" });
});

module.exports = router;