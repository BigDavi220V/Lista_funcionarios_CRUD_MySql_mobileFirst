# Back_end_Front_end

Projeto simples de API com Node.js, Express e MySQL para gerenciar funcionários.

## Tecnologias utilizadas

- Node.js
- Express
- MySQL2
- dotenv

## Estrutura do projeto

```text
Back_end_Front_end/
├── package.json
├── src/
│   ├── config/
│   ├── controllers/
│   ├── database/
│   ├── public/
│   ├── routes/
│   └── server.js
```

## Requisitos

- Node.js instalado
- MySQL instalado e rodando
- npm

## Instalação

1. Entre na pasta do projeto:

```powershell
cd C:\caminho\para\Back_end_Front_end
```

2. Instale as dependências:

```powershell
npm install
```

## Configuração do Banco de Dados

1. Crie o banco e a tabela com o script em:

```text
src/database/script_db_and_table.sql
```

2. Crie o arquivo `.env` dentro da pasta `src` com as seguintes variáveis:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=empresa_db
PORT=3306
```

> Ajuste `DB_USER`, `DB_PASSWORD` e `DB_NAME` conforme a sua configuração local.

## Executando a API

Entre na pasta `src` e rode:

```powershell
cd src
node server.js
```

O servidor ficará disponível em:

```text
http://localhost:3000
```

## Endpoints da API

### Listar funcionários

```http
GET /funcionarios
```

### Inserir funcionário

```http
POST /funcionarios
```

Body exemplo:

```json
{
  "nome": "João",
  "cargo": "Desenvolvedor",
  "salario": 5000.00
}
```

### Atualizar funcionário

```http
PUT /funcionarios/:id
```

Body exemplo:

```json
{
  "nome": "João Silva",
  "cargo": "Analista",
  "salario": 5500.00
}
```

## Testando no Thunder Client

Você pode testar as rotas usando o Thunder Client com as URLs abaixo:

- `GET http://localhost:3000/funcionarios`
- `POST http://localhost:3000/funcionarios`
- `PUT http://localhost:3000/funcionarios/1`

## Testando no GitBash no terminal

### Listar todos os funcionários (GET)
curl http://localhost:3000/funcionarios

### Inserir um novo funcionário (POST)
curl -X POST http://localhost:3000/funcionarios \
  -H "Content-Type: application/json" \
  -d '{"nome":"Maria","cargo":"Dev","salario":5500}'

### Atualizar o funcionário com ID 1 (PUT)
curl -X PUT http://localhost:3000/funcionarios/1 \
  -H "Content-Type: application/json" \
  -d '{"nome":"Maria S.","cargo":"Dev Pleno","salario":6500}'

### Excluir o funcionário com ID 1 (DELETE)
curl -X DELETE http://localhost:3000/funcionarios/1

## Observações

- Se o MySQL estiver rodando com outra senha ou outro usuário, ajuste o arquivo `.env`.
- Se a API retornar erro `500`, normalmente o problema está na conexão com o banco ou na tabela `funcionarios`.
.