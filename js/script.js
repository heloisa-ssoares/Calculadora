const tela = document.getElementById("tela");
const historico = document.getElementById("historico");
let valorAtual = "";
let operador = "";
let valorAnterior = "";

// Botões numéricos
document.querySelectorAll("[data-num]").forEach(botao => {
  botao.addEventListener("click", () => {
    const num = botao.getAttribute("data-num");
    
    // Impede múltiplos pontos
    if (num === "." && valorAtual.includes(".")) {
      return;
    }
    
    // Se for zero inicial, substitui
    if (valorAtual === "0" && num !== ".") {
      valorAtual = num;
    } else {
      valorAtual += num;
    }
    
    tela.value = valorAtual;
    atualizarHistorico();
  });
});

// Botões de operação
document.querySelectorAll("[data-op]").forEach(botao => {
  botao.addEventListener("click", () => {
    const op = botao.getAttribute("data-op");
   
    if (op === "=") {
      calcular();
    } else if (op === "⌫") {
      // Backspace
      if (valorAtual.length > 1) {
        valorAtual = valorAtual.slice(0, -1);
        tela.value = valorAtual;
      } else {
        valorAtual = "0";
        tela.value = "0";
      }
      atualizarHistorico();
    } else if (op === "Ac") {
      // Limpar tudo
      valorAtual = "0";
      operador = "";
      valorAnterior = "";
      tela.value = "0";
      historico.textContent = "";
    } else {
      // Operadores: +, -, *, /
      if (valorAtual !== "" && valorAtual !== "0") {
        if (valorAnterior !== "" && operador !== "") {
          calcular();
        } else {
          valorAnterior = valorAtual;
        }
        operador = op;
        valorAtual = "0";
        tela.value = "0";
        atualizarHistorico();
      }
    }
  });
});

// Função para calcular
function calcular() {
  if (operador && valorAnterior && valorAtual && valorAtual !== "0") {
    let resultado;
    const anterior = parseFloat(valorAnterior);
    const atual = parseFloat(valorAtual);
    
    switch (operador) {
      case "+": resultado = anterior + atual; break;
      case "-": resultado = anterior - atual; break;
      case "*": resultado = anterior * atual; break;
      case "/": 
        if (atual === 0) {
          tela.value = "Erro";
          historico.textContent = `${formatarNumero(valorAnterior)} ${operador} ${formatarNumero(valorAtual)} =`;
          return;
        }
        resultado = anterior / atual; 
        break;
    }
    
    // Mostra o histórico com a expressão completa
    historico.textContent = `${formatarNumero(valorAnterior)} ${operador} ${formatarNumero(valorAtual)} =`;
    
    // Formata o resultado
    tela.value = formatarNumero(resultado.toString());
    valorAtual = resultado.toString();
    valorAnterior = "";
    operador = "";
  }
}

// Atualiza o histórico durante a digitação
function atualizarHistorico() {
  if (valorAnterior && operador) {
    historico.textContent = `${formatarNumero(valorAnterior)} ${operador} ${formatarNumero(valorAtual)}`;
  } else {
    historico.textContent = formatarNumero(valorAtual);
  }
}

// Formata números (ponto para milhar, vírgula para decimal)
function formatarNumero(numero) {
  if (!numero || numero === "0") return "";
  
  // Converte para número
  const num = parseFloat(numero);
  if (isNaN(num)) return "";
  
  // Formata com separadores
  return num.toLocaleString('pt-BR', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 8
  });
}

// Inicialização
tela.value = "0";