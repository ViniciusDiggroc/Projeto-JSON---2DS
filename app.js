const express = require("express");
const app = express();

//permite que o server entenda o json
app.use(express.json());

//permite que o server entenda dados de um form HTML
app.use(express.urlencoded({ extended: true }));

//importar rotas de categoria
const clientesRoutes = require("./routes/clientesRoutes");
const fornecedoresRoutes = require("./routes/fornecedoresRoutes");
const funcionariosRoutes = require("./routes/funcionariosRoutes");
const alunoRoutes = require("./routes/alunoRoutes");

app.use("/clientes", clientesRoutes); 

app.use("/Alunos", alunoRoutes);

app.use("/fornecedores", fornecedoresRoutes); 

app.use("/funcionarios", funcionariosRoutes); 

//rota principal
app.get("/", (req, res) => {
    res.send("Servidor funcionando!");
});

app.listen(3000, () => {
    console.log("Servidor em http://localhost:3000");
});