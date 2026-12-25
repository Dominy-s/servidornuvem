// npm i express
const express = require("express"); //importa a framework
var bodyParser = require("body-parser");
const app = express(); //atribui o nome da framework ao nome app
var jsonParser = bodyParser.json();
// npm i cors
var cors = require("cors");
app.use(cors());

var up = 0;
var down = 0;
var left = 0;
var right = 0;
var garra = 0;

// recebe pelo POST os comandos enviados pela página web
app.post("/", jsonParser, function (req, res) {
  res.writeHead(200, { "Content-Type": "application/json", mode: "cors" });

  // armazena os comandos recebidos
  up = req.body.up;
  down = req.body.down;
  left = req.body.left;
  right = req.body.right;
  garra = req.body.garra;

  res.end();
});

// devolve os últimos comandos para o cliente local (Python), que repassa ao CLP
app.get("/", function (req, res) {
  res.writeHead(200, { "Content-Type": "application/json", mode: "cors" });
  res.write(
    JSON.stringify({
      up: up,
      down: down,
      left: left,
      right: right,
      garra: garra,
    }),
  );
  res.end();
});

// o serviço de hospedagem define a porta pela variável PORT; localmente usa 3000
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));