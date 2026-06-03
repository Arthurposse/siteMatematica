const perguntas = [
    {
    pergunta: "Qual é o resultado de 2 + 3 × 4?",
    opcoes: ["20", "14", "24", "10"],
    correta: 1
},
{
    pergunta: "Quanto vale (2 + 3) × 4?",
    opcoes: ["14", "10", "20", "24"],
    correta: 2
},
{
    pergunta: "Qual é o resultado de (-3)² ?",
    opcoes: ["-9", "9", "-6", "6"],
    correta: 1
},
{
    pergunta: "Qual é o resultado de -3² ?",
    opcoes: ["9", "-9", "-6", "6"],
    correta: 1
},
{
    pergunta: "Qual destes números NÃO é racional?",
    opcoes: ["0,75", "2/3", "√2", "-8"],
    correta: 2
},
{
    pergunta: "Qual é o valor de 0,5 + 0,25?",
    opcoes: ["0,75", "0,30", "0,80", "0,70"],
    correta: 0
},
{
    pergunta: "Quanto vale 10⁰ ?",
    opcoes: ["0", "1", "10", "100"],
    correta: 1
},
{
    pergunta: "Quanto vale 1²⁰ ?",
    opcoes: ["1", "20", "0", "100"],
    correta: 0
},
{
    pergunta: "Qual é o resultado de 5 - (-3)?",
    opcoes: ["2", "-2", "8", "-8"],
    correta: 2
},
{
    pergunta: "Qual é o resultado de -5 + 3?",
    opcoes: ["2", "-2", "8", "-8"],
    correta: 1
},
{
    pergunta: "Qual destes números é inteiro?",
    opcoes: ["7/2", "-3", "0,5", "π"],
    correta: 1
},
{
    pergunta: "Qual é o resultado de 100 ÷ 10 ÷ 2?",
    opcoes: ["20", "5", "50", "10"],
    correta: 1
},
{
    pergunta: "Quanto vale 2³ × 2² ?",
    opcoes: ["32", "64", "16", "8"],
    correta: 0
},
{
    pergunta: "Quanto vale 2³ + 2² ?",
    opcoes: ["32", "12", "16", "64"],
    correta: 1
},
{
    pergunta: "Qual destes números é irracional?",
    opcoes: ["√16", "0,333...", "√7", "-2"],
    correta: 2
},
{
    pergunta: "Quanto vale √25 ?",
    opcoes: ["25", "10", "5", "2,5"],
    correta: 2
},
{
    pergunta: "Quanto vale √49 ?",
    opcoes: ["6", "8", "7", "9"],
    correta: 2
},
{
    pergunta: "Se x = 4, quanto vale 2x + 3?",
    opcoes: ["8", "10", "11", "12"],
    correta: 2
},
{
    pergunta: "Se y = 3, quanto vale y² + 1?",
    opcoes: ["10", "7", "9", "12"],
    correta: 0
},
{
    pergunta: "Qual é o resultado de 3² + 4² ?",
    opcoes: ["25", "49", "7", "24"],
    correta: 0
},
{
    pergunta: "Qual é o valor de 2³?",
    opcoes: ["6", "8", "9", "12"],
    correta: 1
},
{
    pergunta: "Qual destes números é irracional?",
    opcoes: ["4", "0,5", "√2", "-10"],
    correta: 2
},
{
    pergunta: "Quanto vale 5 + 3 × 2?",
    opcoes: ["16", "11", "10", "13"],
    correta: 1
},
{
    pergunta: "Qual destes é um número racional?",
    opcoes: ["π", "√3", "2/5", "√7"],
    correta: 2
},
{
    pergunta: "Qual é o resultado de (-8) + 3?",
    opcoes: ["5", "-5", "-11", "11"],
    correta: 1
},
{
    pergunta: "Em 3x + 5, qual é o coeficiente de x?",
    opcoes: ["5", "3", "x", "8"],
    correta: 1
},
{
    pergunta: "Quanto vale 10²?",
    opcoes: ["20", "100", "1000", "10"],
    correta: 1
},
{
    pergunta: "Qual destes números é inteiro?",
    opcoes: ["1,5", "3/2", "-7", "√5"],
    correta: 2
},
{
    pergunta: "Resolva: 18 ÷ 3 + 2",
    opcoes: ["8", "6", "4", "12"],
    correta: 0
},
{
    pergunta: "Qual expressão representa o dobro de um número x?",
    opcoes: ["x + 2", "x²", "2x", "x/2"],
    correta: 2
},
{
    pergunta: "Qual é o resultado de 6 ÷ 2(1+2)?",
    opcoes: ["1", "9", "3", "6"],
    correta: 1
},
{
    pergunta: "Quanto vale 0 ÷ 5 ?",
    opcoes: ["5", "0", "Não existe", "1"],
    correta: 1
},
{
    pergunta: "Quanto vale 5 ÷ 0 ?",
    opcoes: ["0", "5", "∞", "Não existe"],
    correta: 3
},
{
    pergunta: "Qual número é maior?",
    opcoes: ["0,9", "0,89", "São iguais", "Não é possível saber"],
    correta: 0
},
{
    pergunta: "Qual é o resultado de (-1) × (-1)?",
    opcoes: ["-1", "1", "0", "2"],
    correta: 1
},
{
    pergunta: "Qual é o resultado de (-1)³ ?",
    opcoes: ["1", "-1", "3", "0"],
    correta: 1
},
{
    pergunta: "Qual é o resultado de (-1)⁴ ?",
    opcoes: ["-1", "4", "1", "0"],
    correta: 2
},
{
    pergunta: "Quanto vale 2 + 2 × 2 + 2 ?",
    opcoes: ["8", "12", "6", "10"],
    correta: 2
},
{
    pergunta: "Quanto vale 1/2 + 1/2 ?",
    opcoes: ["1", "2", "1/4", "0,5"],
    correta: 0
},
{
    pergunta: "Qual destes números NÃO é inteiro?",
    opcoes: ["-5", "0", "4", "4,1"],
    correta: 3
}
];

let indice = 0;
let respostasUsuario = [];
let respostaSelecionada = null;

const pergunta = document.getElementById("pergunta");
const alternativas = document.getElementById("alternativas");
const btnProxima = document.getElementById("btnProxima");
const resultado = document.getElementById("resultado");
const contador = document.getElementById("contador");
const progresso = document.getElementById("progresso");
const barra = document.getElementById("barraProgresso");

function carregarPergunta(){

    let atual = perguntas[indice];

    contador.textContent = `Questão ${indice + 1}`;
    progresso.textContent = `${indice + 1}/${perguntas.length}`;

    barra.style.width =
        ((indice + 1) / perguntas.length) * 100 + "%";

    pergunta.textContent = atual.pergunta;

    alternativas.innerHTML = "";

    respostaSelecionada = null;
    btnProxima.disabled = true;

    atual.opcoes.forEach((opcao, posicao)=>{

        const div = document.createElement("div");

        div.classList.add("alternativa");
        div.textContent = opcao;

        div.onclick = () => {

            document
                .querySelectorAll(".alternativa")
                .forEach(el =>
                    el.classList.remove("selecionada")
                );

            div.classList.add("selecionada");

            respostaSelecionada = posicao;

            btnProxima.disabled = false;
        }

        alternativas.appendChild(div);
    });
}

btnProxima.onclick = () => {

    respostasUsuario.push(respostaSelecionada);

    indice++;

    if(indice < perguntas.length){
        carregarPergunta();
    }else{
        mostrarResultado();
    }
}

function mostrarResultado(){

    document.getElementById("quiz").style.display = "none";

    resultado.classList.remove("oculto");

    let acertos = 0;

    let html = `
        <h2>Resultado Final</h2>
        <br>
    `;

    perguntas.forEach((q, i)=>{

        let correta = q.correta;
        let resposta = respostasUsuario[i];

        if(correta === resposta){
            acertos++;
        }

        html += `
        <div class="resultado-item">
            <strong>${i+1}. ${q.pergunta}</strong><br><br>

            Sua resposta:
            <span class="${
                correta === resposta
                ? "correta"
                : "errada"
            }">
                ${q.opcoes[resposta]}
            </span>

            <br>

            Resposta correta:
            <span class="correta">
                ${q.opcoes[correta]}
            </span>
        </div>
        `;
    });

    let percentual =
        ((acertos / perguntas.length) * 100).toFixed(0);

    html =
    `
    <h2>🎯 Você acertou ${acertos} de ${perguntas.length}</h2>
    <h3>Nota: ${percentual}%</h3>
    <br>
    `
    + html;

    resultado.innerHTML = html;
}

carregarPergunta();