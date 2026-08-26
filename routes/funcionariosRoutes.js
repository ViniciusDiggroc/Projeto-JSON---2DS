const express = require("express");
const router = express.Router();

let funcionarios = [
    {
        id : 1, 
        nome : "Miguel Pinto Ronaldo",
        email : "Miguel.Pinto01@gmail.com"
    },
    {
        id : 2, 
        nome : "Robson silva",
        email : "Robson.Silva45@gmail.com"
    },
    
    
    
];

//rota para mostrar todas as funcionarios
router.get("/", (req, res) => {
    res.status(200).json(funcionarios);
});

//rota por ID
//localhost:3000/funcionarios/1
router.get("/:id", (req, res) => {
    let id = Number(req.params.id);
    let funcionario = funcionarios.find(fun => fun.id === id);

    if (!funcionario) {
        return res.status(404).json({
            mensagem: 'funcionario não encontrado'
        });
    }

    res.status(200).json(funcionario);
});

//rota para salvar - post 
router.post("/", (req, res) => {
    let { nome, email } = req.body;

    if (!nome){
        return res.status(400).json({
            mensagem : "O nome é obrigatório"
        });
    }

    let novoRegistro = {
        id: funcionarios.length + 1,
        nome,
        email
    };

    funcionarios.push(novoRegistro);
    res.status(201).json(novoRegistro);
});

//rota para editar - put 
router.put("/:id", (req, res) => {
    let id = Number(req.params.id);
    let funcionario = funcionarios.find(fun => fun.id === id);
    let { nome, email } = req.body;

     if (!funcionario) {
        return res.status(404).json({
            mensagem: 'funcionario não encontrada'
        });
    }

    funcionario.nome = nome;
    funcionario.email = email;

    res.status(200).json({
        mensagem: "funcionario atualizada",
        funcionario
    });
});


//excluir registro
router.delete("/:id", (req, res) => {
    let id = parseInt(req.params.id);
    
    let indice = funcionarios.findIndex((f) => f.id === id);

    if(indice === -1){
        return res.status(404).json({
            mensagem: "Funcionario não encontrado"
        })
    }

    funcionarios.splice(indice, 1);

    res.json({mensagem: "Funcionarios removido com sucesso"});
});


module.exports = router;
