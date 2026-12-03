# Análise e Evolução de Funcionalidade — Semáforo Interativo (React)

Trabalho Final da disciplina **Paradigmas de Programação (2026.2)** — **UNINASSAU Maceió**.  
**Integrantes:**
- Enzo Rafael Gomes de Melo ([`@Enzo-Coder5`](https://github.com/Enzo-Coder5))
- Pedro Henrique Cavalcante Araújo ([`@phenrique29`](https://github.com/phenrique29))

---

## 1. Projeto Base Analisado
- **Repositório original:** [`EliAndrea/traffic-light`](https://github.com/EliAndrea/traffic-light)
- **Autora original:** Eli Quijada (`EliAndrea`)
- **Commit analisado:** `1346957`
- **Recorte escolhido:** Componente principal `TrafficLight` (`src/App.js`)

---

## 2. Paradigmas e Conceitos Identificados
1. **Orientação a Objetos:** Encapsulamento do estado interno e ciclo de vida do componente na classe `TrafficLight` (`extends Component`).
2. **Programação Funcional:** Extração da regra de transição de estados e durações para a função pura `proximoEstadoSemaforo(cor)`, sem efeitos colaterais, e atualização imutável via `this.setState(...)`.
3. **Eventos e Concorrência:** Controle assíncrono do ciclo automático com `setTimeout`, interatividade manual via `onClick` e prevenção de vazamento de memória com `clearTimeout` no `componentWillUnmount()`.

---

## 3. Melhorias Aplicadas (`semaforo.js`)
- **Desacoplamento da regra de negócio:** Separação da lógica de troca de cores e tempos para a função pura `proximoEstadoSemaforo(cor)`, permitindo testes unitários isolados da interface React.
- **Ciclo automático temporizado:** Implementação de transição automática contínua (**5s** vermelha $\rightarrow$ **5s** verde $\rightarrow$ **3s** amarela), mantendo a possibilidade de acionamento manual pelo clique.
- **Padronização em português:** Tradução dos identificadores mantendo compatibilidade total com o `App.css` original.

---

## 4. Estrutura do Repositório
| Arquivo | Descrição |
| :--- | :--- |
| `semaforo.js` | Código refatorado contendo a função pura `proximoEstadoSemaforo` e o componente `TrafficLight`. |
| `teste.js` | Suíte de testes unitários automatizados utilizando o módulo nativo `assert` do Node.js. |
| `README.md` | Documentação técnica do projeto, instruções de verificação e créditos. |

---

## 5. Como Executar a Verificação (`teste.js`)
Com o **Node.js** instalado, clone o repositório ou abra a pasta local no terminal e execute:

```bash
node teste.js
