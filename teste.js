const assert = require('assert');

function proximoEstadoSemaforo(cor) {
  switch (cor) {
    case 'vermelha':
      return {
        estado: { estadovermelha: 'acesa', estadoAmarela: 'apagada', estadoVerde: 'apagada' },
        proximaCor: 'verde',
        tempoMs: 5000
      };
    case 'verde':
      return {
        estado: { estadovermelha: 'apagada', estadoAmarela: 'apagada', estadoVerde: 'acesa' },
        proximaCor: 'amarela',
        tempoMs: 5000
      };
    case 'amarela':
      return {
        estado: { estadovermelha: 'apagada', estadoAmarela: 'acesa', estadoVerde: 'apagada' },
        proximaCor: 'vermelha',
        tempoMs: 3000
      };
    default:
      return {
        estado: { estadovermelha: 'apagada', estadoAmarela: 'apagada', estadoVerde: 'apagada' },
        proximaCor: 'vermelha',
        tempoMs: 1000
      };
  }
}


assert.deepStrictEqual(proximoEstadoSemaforo('vermelha'), {
  estado: { estadovermelha: 'acesa', estadoAmarela: 'apagada', estadoVerde: 'apagada' },
  proximaCor: 'verde',
  tempoMs: 5000
});


assert.deepStrictEqual(proximoEstadoSemaforo('verde'), {
  estado: { estadovermelha: 'apagada', estadoAmarela: 'apagada', estadoVerde: 'acesa' },
  proximaCor: 'amarela',
  tempoMs: 5000
});


assert.deepStrictEqual(proximoEstadoSemaforo('amarela'), {
  estado: { estadovermelha: 'apagada', estadoAmarela: 'acesa', estadoVerde: 'apagada' },
  proximaCor: 'vermelha',
  tempoMs: 3000
});

console.log('Sucesso: todas as transições e tempos do semáforo foram verificados!');
