const express = require("express");
const router = express.Router();

let fornecedores = [
    {
        id: 1,
        nome: "Pão de acucar",
        telefone: "(67) 99999-9644"
    },
    {
        id: 2,
        nome: "Roupas",
        telefone: "(42) 09067-9000"
    }
];

// GET - mostrar todos os fornecedores
router.get("/", (req, res) => {
    res.status(200).json(fornecedores);
});

// GET por ID
// localhost:3000/fornecedores/1
router.get("/:id", (req, res) => {
    let id = Number(req.params.id);

    let fornecedor = fornecedores.find(
        fornecedor => fornecedor.id === id
    );

    if (!fornecedor) {
        return res.status(404).json({
            mensagem: "Fornecedor não encontrado"
        });
    }

    res.status(200).json(fornecedor);
});

// POST - salvar
router.post("/", (req, res) => {
    let { nome, telefone } = req.body;

    if (!nome) {
        return res.status(400).json({
            mensagem: "O nome é obrigatório"
        });
    }

    let novoRegistro = {
        id: fornecedores.length + 1,
        nome,
        telefone
    };

    fornecedores.push(novoRegistro);

    res.status(201).json(novoRegistro);
});

// PUT - editar
router.put("/:id", (req, res) => {
    let id = Number(req.params.id);

    let fornecedor = fornecedores.find(
        fornecedor => fornecedor.id === id
    );

    let { nome, telefone } = req.body;

    if (!fornecedor) {
        return res.status(404).json({
            mensagem: "Fornecedor não encontrado"
        });
    }

    fornecedor.nome = nome;
    fornecedor.telefone = telefone;

    res.status(200).json({
        mensagem: "Fornecedor atualizado",
        fornecedor
    });
});

//excluir registro
router.delete("/:id", (req, res) => {
    let id = parseInt(req.params.id);
    
    let indice = fornecedores.findIndex((fo) => fo.id === id);

    if(indice === -1){
        return res.status(404).json({
            mensagem: "Fornecedores não encontrado"
        })
    }

    fornecedores.splice(indice, 1);

    res.json({mensagem: "Fornecedores removido com sucesso"});
});



module.exports = router;