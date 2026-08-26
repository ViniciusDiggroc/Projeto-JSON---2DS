const express = require("express");
const router = express.Router();

let clientes = [
    {
        id : 1, 
        nome : "Roberto Pinto Ronaldo",
        email : "Roberto.Pinto01@gmail.com"
    },
    {
        id : 2, 
        nome : "Sevenaldo Rogerio Bandeira",
        email : "Sevenaldo.Bandeira32@gmail.com"
    },
    {
        id : 3, 
        nome : "Olavo Leite Ronaldo Carioca",
        email : "Olavo.Leite67@gmail.com"
    
    }
    
];
//rota para mostrar todas as clientes
router.get("/", (req, res) => {
    res.status(200).json(clientes);
});

//rota por ID
//localhost:3000/clientes/1
router.get("/:id", (req, res) => {
    let id = Number(req.params.id);
    let cliente = clientes.find(cli => cli.id === id);

    if (!cliente) {
        return res.status(404).json({
            mensagem: 'cliente não encontrada'
        });
    }

    res.status(200).json(cliente);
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
        id: clientes.length + 1,
        nome,
        email
    };

    clientes.push(novoRegistro);
    res.status(201).json(novoRegistro);
});

//rota para editar - put 
router.put("/:id", (req, res) => {
    let id = Number(req.params.id);
    let cliente = clientes.find(cli => cli.id === id);
    let { nome, email } = req.body;

     if (!cliente) {
        return res.status(404).json({
            mensagem: 'cliente não encontrada'
        });
    }

    cliente.nome = nome;
    cliente.email = email;

    res.status(200).json({
        mensagem: "cliente atualizada",
        cliente
    });
});

//excluir registro
router.delete("/:id", (req, res) => {
    let id = parseInt(req.params.id);
    
    let indice = clientes.findIndex((c) => c.id === id);

    if(indice === -1){
        return res.status(404).json({
            mensagem: "Cliente não encontrado"
        })
    }

    clientes.splice(indice, 1);

    res.json({mensagem: "Cliente removido com sucesso"});
});


module.exports = router;
