# Análise e Melhoria — Semáforo Interativo (React)

Projeto base analisado: [EliAndrea/traffic-light](https://github.com/EliAndrea/traffic-light) (commit `1346957`).

## O que foi alterado
- Extração da regra de transição de estados e temporização para a função pura `proximoEstadoSemaforo(cor)`.
- Implementação de ciclo automático temporizado (`5s` vermelha, `5s` verde, `3s` amarela) usando `setTimeout` e `clearTimeout`.
- Tradução dos identificadores para português mantendo compatibilidade com o `App.css` original.

## Como verificar os testes unitários
Com o **Node.js** instalado, execute no terminal dentro da pasta do projeto:

```bash
node teste.js
