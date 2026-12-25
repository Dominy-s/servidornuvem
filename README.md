# servidornuvem: API para controle remoto de braço robótico

Servidor em **Node.js + Express** que faz a ponte entre uma página web e um braço robótico industrial controlado por CLP.
Faz parte do projeto [RoboWeb](https://github.com/Dominy-s/RoboWeb), desenvolvido na **Especialização Técnica em IoT do SENAI Uberaba (2024)**.

## Como funciona

```
Página web ──POST /──▶ servidornuvem (esta API) ◀──GET /── cliente Python ──Modbus TCP──▶ CLP ──▶ braço robótico Dobot
```

- `POST /` recebe da página web o comando do operador em JSON:
  ```json
  { "up": 0, "down": 0, "left": 1, "right": 0, "garra": 0 }
  ```
- `GET /` devolve o último comando para o cliente local em Python, que o escreve nas bobinas (coils) do CLP via Modbus TCP.

## Tecnologias

Node.js, Express, body-parser, CORS, API REST com JSON.

## Como executar

```bash
npm install
npm start          # usa a porta da variável PORT ou 3000
```

Teste rápido:
```bash
curl -X POST -H "Content-Type: application/json" \
     -d '{"up":1,"down":0,"left":0,"right":0,"garra":0}' http://localhost:3000/
curl http://localhost:3000/
```

## Autor

**Dominy Donizetti Silva**, estudante de Análise e Desenvolvimento de Sistemas (IFTM)
[LinkedIn](https://www.linkedin.com/in/dominy-donizetti-b456b9249/)
