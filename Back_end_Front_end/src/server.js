import express from "express";
import dotenv from "dotenv";
import funcionarioRoutes from "./routes/funcionarioRoutes.js";
dotenv.config();


const app = express();

app.use(express.json());

// Configuração de CORS -> Foi preciso adicionar para permitir que o front-end acesse a API do back-end, 
// caso contrário, o navegador bloqueia as requisições por questões de segurança.
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    if (req.method === 'OPTIONS') {
        return res.sendStatus(200);
    }
    next();
});

app.use('/funcionarios', funcionarioRoutes);

app.use(express.static('public'));

const PORT = process.env.PORT || 3000;
app.listen(PORT,()=>{
    console.log(`Servidor rodando em http://localhost:${PORT}`);
})

