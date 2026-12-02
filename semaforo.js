import React, { Component } from 'react';
import './App.css';


export function proximoEstadoSemaforo(cor) {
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

class TrafficLight extends Component {
  constructor() {
    super();
    this.timer = null;
    const inicial = proximoEstadoSemaforo('vermelha');
    this.state = inicial.estado;
  }

  componentDidMount() {
    
    this.agendarProximaLuz('verde', 5000);
  }

  componentWillUnmount() {
   
    clearTimeout(this.timer);
  }

  agendarProximaLuz(cor, tempoMs) {
    clearTimeout(this.timer);
    this.timer = setTimeout(() => {
      this.ativarLuz(cor);
    }, tempoMs);
  }

  ativarLuz(cor) {
    const { estado, proximaCor, tempoMs } = proximoEstadoSemaforo(cor);
    this.setState(estado);
    this.agendarProximaLuz(proximaCor, tempoMs);
  }

  render() {
    return (
      <div>
        <div id="barra"></div>

        <div id="semaforo">
          <div
            className="luz vermelha"
            id={this.state.estadovermelha}
            onClick={() => this.ativarLuz('vermelha')}
          ></div>

          <div
            className="luz amarela"
            id={this.state.estadoAmarela}
            onClick={() => this.ativarLuz('amarela')}
          ></div>

          <div
            className="luz verde"
            id={this.state.estadoVerde}
            onClick={() => this.ativarLuz('verde')}
          ></div>
        </div>
      </div>
    );
  }
}

export default TrafficLight;
