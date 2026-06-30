// Array para lista de empresas
const listaEmpresas = [];

// Captura dos elementos do DOM

const inputNum1 = document.querySelector('#num1'); 
const inputNum2 = document.querySelector('#num2'); 
const btnNum1 = document.querySelector('#btn-num1'); 
const divLista = document.querySelector('#lista-empresas'); 

// BOTÃO EVENTO 
btnNum1.addEventListener('click', () => {
    
    let nome = inputNum1.value;
    let qtd = Number(inputNum2.value); 

    let receber = qtd * 220;
    let porcentagem = 0;

    // Usando if para descobrir a %
    if (qtd <= 1000) {
        porcentagem = 0;
    } else if (qtd <= 10000) {
        porcentagem = 8; 
    } else if (qtd <= 15000) {
        porcentagem = 10; 
    } else if (qtd <= 25000) {
        porcentagem = 15; 
    } else {
        porcentagem = 20; 
    }

    // Faz a conta do prêmio e do total 
    let premio = (receber * porcentagem) / 100;
    let total = receber + premio;

    // Se não ganhou prêmio, ajusta o texto
    let textoPremio = "R$ " + premio.toFixed(2);
    if (porcentagem === 0) {
        textoPremio = "Não atingiu";
    }

    // Salva os dados no Array
    listaEmpresas.push({ 
        empresa: nome, 
        qtd: qtd, 
        receber: receber, 
        premiacao: textoPremio, 
        total: total 
    });

    let tela = "";

    for (let emp of listaEmpresas) {
        tela += `Empresa: ${emp.empresa} | Qtd: ${emp.qtd}t | Receber: R$ ${emp.receber.toFixed(2)} | Prêmio: ${emp.premiacao} | Total: R$ ${emp.total.toFixed(2)} <br><hr>`;
    }
  
    divLista.innerHTML = tela;

    // Limpa os campos
    inputNum1.value = "";
    inputNum2.value = "";
});

