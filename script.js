const perguntas = [
{
    pergunta: "Qual é o resultado de 2 + 3 × 4?",
    opcoes: ["20", "14", "24", "10"],
    correta: 1,
    explicacao: "Pela regra de ordem das operações matemáticas, a multiplicação deve ser feita antes da adição. Portanto: 3 × 4 = 12, e depois 2 + 12 = 14."
},
{
    pergunta: "Qual é o resultado de (2 + 3) × 4?",
    opcoes: ["14", "10", "20", "24"],
    correta: 2,
    explicacao: "Os parênteses alteram a ordem de prioridade. Primeiro resolvemos o que está dentro deles: 2 + 3 = 5. Depois multiplicamos pelo número de fora: 5 × 4 = 20."
},
{
    pergunta: "Qual destes números é irracional?",
    opcoes: ["0,75", "2/3", "√2", "-8"],
    correta: 2,
    explicacao: "Números irracionais são aqueles que não podem ser escritos na forma de fração. A raiz quadrada de 2 (√2) é uma dízima não periódica infinita, logo, é irracional."
},
{
    pergunta: "Qual destes números é inteiro?",
    opcoes: ["7/2", "-3", "0,5", "π"],
    correta: 1,
    explicacao: "O conjunto dos números inteiros (ℤ) possui os números positivos, negativos e o zero, sem partes fracionárias ou decimais. Portanto, -3 é um número inteiro."
},
{
    pergunta: "Qual destes números pertence aos naturais?",
    opcoes: ["-1", "0", "√2", "2,5"],
    correta: 1,
    explicacao: "O conjunto dos números naturais (ℕ) é formado pelos números inteiros não-negativos: {0, 1, 2, 3...}. Logo, o 0 pertence a esse conjunto."
},
{
    pergunta: "A soma de dois números reais é sempre:",
    opcoes: ["Natural", "Inteiro", "Real", "Irracional"],
    correta: 2,
    explicacao: "O conjunto dos números reais (ℝ) é fechado para a operação de adição. Isso significa que somar dois números reais sempre resultará em outro número real."
},
{
    pergunta: "Qual destes NÃO é racional?",
    opcoes: ["0,25", "-5", "√3", "7/8"],
    correta: 2,
    explicacao: "Números racionais podem ser expressos como frações. √3 resulta em um número decimal infinito e não periódico, sendo, portanto, um número irracional (não racional)."
},
{
    pergunta: "Quanto vale 14¹?",
    opcoes: ["14", "1", "196", "0"],
    correta: 0,
    explicacao: "Qualquer número elevado à potência de 1 é igual a ele mesmo. Portanto, 14¹ = 14."
},
{
    pergunta: "Quanto vale 10⁰?",
    opcoes: ["10", "0", "1", "100"],
    correta: 2,
    explicacao: "Por definição matemática, qualquer número diferente de zero elevado à potência zero é igual a 1."
},
{
    pergunta: "Quanto vale 0³²?",
    opcoes: ["32", "1", "0", "Indefinido"],
    correta: 2,
    explicacao: "O número 0 multiplicado por si mesmo qualquer número de vezes sempre resultará em 0."
},
{
    pergunta: "Quanto vale (-1)⁵⁰?",
    opcoes: ["-1", "1", "50", "0"],
    correta: 1,
    explicacao: "Quando a base é negativa e o expoente é um número par, o resultado sempre será positivo. Como 1 elevado a qualquer potência é 1, o resultado é 1."
},
{
    pergunta: "Quanto vale (-1)³³?",
    opcoes: ["-1", "1", "33", "0"],
    correta: 0,
    explicacao: "Quando a base é negativa e o expoente é um número ímpar, o resultado mantém o sinal negativo. Portanto, (-1)³³ = -1."
},
{
    pergunta: "Quanto vale -8⁰?",
    opcoes: ["1", "-1", "8", "0"],
    correta: 1,
    explicacao: "Atenção ao sinal! Como não há parênteses, o sinal de menos não está elevado ao expoente zero. Apenas o 8 está. Assim, calculamos 8⁰ = 1 e mantemos o sinal de menos exterior: -1."
},
{
    pergunta: "Quanto vale (-8)⁰?",
    opcoes: ["-1", "1", "8", "0"],
    correta: 1,
    explicacao: "Aqui o número negativo está entre parênteses, o que significa que todo o número -8 está elevado a zero. Qualquer número (exceto zero) elevado a zero é igual a 1."
},
{
    pergunta: "Quanto vale 5⁻²?",
    opcoes: ["25", "1/25", "-25", "1/5"],
    correta: 1,
    explicacao: "Um expoente negativo indica que devemos inverter a base. O inverso de 5 é 1/5. Elevando ao quadrado, temos 1 / (5²) = 1/25."
},
{
    pergunta: "Quanto vale (-2/5)⁻³?",
    opcoes: ["-125/8", "-8/125", "125/8", "8/125"],
    correta: 0,
    explicacao: "Primeiro, o expoente negativo inverte a fração: de -2/5 passa para -5/2. Depois, elevamos ao cubo: (-5)³ = -125 e (2)³ = 8. O resultado é -125/8."
},
{
    pergunta: "Quanto vale √225?",
    opcoes: ["25", "15", "225", "30"],
    correta: 1,
    explicacao: "A raiz quadrada busca um número que multiplicado por si mesmo resulte no valor de dentro. Como 15 × 15 = 225, √225 = 15."
},
{
    pergunta: "Quanto vale ³√64?",
    opcoes: ["4", "8", "16", "32"],
    correta: 0,
    explicacao: "A raiz cúbica busca um número que multiplicado por si mesmo três vezes resulte no valor interno. Como 4 × 4 × 4 = 64, ³√64 = 4."
},
{
    pergunta: "Quanto vale ⁵√(-1)?",
    opcoes: ["1", "-1", "0", "Não existe"],
    correta: 1,
    explicacao: "Raízes com índice ímpar (como 5) de números negativos existem no conjunto dos reais. Como (-1) × (-1) × (-1) × (-1) × (-1) = -1, a resposta é -1."
},
{
    pergunta: "Quanto vale √0,64?",
    opcoes: ["0,8", "8", "0,64", "0,08"],
    correta: 0,
    explicacao: "Podemos transformar em fração: 0,64 é o mesmo que 64/100. Tirando a raiz do numerador e do denominador separadamente, temos √64 / √100 = 8/10 = 0,8."
},
{
    pergunta: "Quanto vale √(49/900)?",
    opcoes: ["7/30", "49/30", "7/900", "49/900"],
    correta: 0,
    explicacao: "Quando temos a raiz de uma fração inteira, podemos calcular a raiz quadrada do numerador (número de cima) e do denominador (número de baixo) separadamente. Portanto: √49 = 7 e √900 = 30, resultando na fração 7/30."
},
{
    pergunta: "Qual expressão representa o triplo de um número x?",
    opcoes: ["x+3", "3x", "x³", "3+x"],
    correta: 1,
    explicacao: "O 'triplo' significa multiplicar algo por 3. Na álgebra, omitimos o sinal de multiplicação entre o número e a incógnita, ficando 3x."
},
{
    pergunta: "Qual expressão representa a quarta parte de x?",
    opcoes: ["4x", "x/4", "4/x", "x-4"],
    correta: 1,
    explicacao: "A 'quarta parte' de um valor indica que ele foi dividido em 4 partes iguais. Representamos essa divisão em forma de fração: x/4."
},
{
    pergunta: "A soma de um número x com seu dobro é:",
    opcoes: ["2x", "3x", "x²", "x+2"],
    correta: 1,
    explicacao: "O dobro de x é 2x. A soma de x com seu dobro é escrita como: x + 2x. Somando os termos semelhantes, obtemos 3x."
},
{
    pergunta: "O cubo de um número x é:",
    opcoes: ["3x", "x²", "x³", "x+3"],
    correta: 2,
    explicacao: "O 'cubo' de um número refere-se a esse número elevado à terceira potência (expoente 3). Portanto, a representação correta é x³."
},
{
    pergunta: "Qual das opções abaixo é um monômio?",
    opcoes: ["3x²", "x+2", "4x-1", "a+b"],
    correta: 0,
    explicacao: "Um monômio é uma expressão algébrica constituída por apenas um termo (um produto de números e variáveis). Expressões como 'x+2' possuem dois termos (binômios)."
},
{
    pergunta: "Qual é o coeficiente de -5a²b?",
    opcoes: ["-5", "5", "a²b", "-a²b"],
    correta: 0,
    explicacao: "O coeficiente numérico de um monômio é a parte constante (o número), incluindo o seu sinal. Nesse caso, o número multiplicando a parte literal é -5."
},
{
    pergunta: "Qual é a parte literal de -5a²b?",
    opcoes: ["-5", "a²b", "5a²", "ab"],
    correta: 1,
    explicacao: "A parte literal de um monômio é a parte constituída pelas variáveis (letras) e seus respectivos expoentes. No termo -5a²b, a parte literal é a²b."
},
{
    pergunta: "Quanto vale -2xyz - 4xyz - xyz - 5xyz?",
    opcoes: ["-12xyz", "-10xyz", "12xyz", "-8xyz"],
    correta: 0,
    explicacao: "Como todos os termos são semelhantes (possuem a mesma parte literal 'xyz'), basta somar seus coeficientes: -2 - 4 - 1 - 5 = -12. Mantendo a parte literal, temos -12xyz."
},
{
    pergunta: "Quanto vale 8ab - 12ab?",
    opcoes: ["4ab", "-4ab", "20ab", "-20ab"],
    correta: 1,
    explicacao: "Subtraindo os coeficientes dos termos semelhantes: 8 - 12 = -4. Mantendo a parte literal 'ab', o resultado final é -4ab."
},
{
    pergunta: "Quanto vale 15x²y + 3x²y?",
    opcoes: ["18x²y", "12x²y", "45x²y", "18xy"],
    correta: 0,
    explicacao: "Somamos os coeficientes numéricos por se tratar de termos semelhantes: 15 + 3 = 18. A parte literal permanece intacta: 18x²y."
},
{
    pergunta: "Quanto vale (+4m) × (-3m²)?",
    opcoes: ["-12m³", "-7m²", "12m³", "-12m²"],
    correta: 0,
    explicacao: "Na multiplicação de monômios, multiplicamos os coeficientes: 4 × (-3) = -12. Para a parte literal, somamos os expoentes das bases iguais (propriedade da potenciação): m¹ × m² = m³. Resultado: -12m³."
},
{
    pergunta: "Quanto vale (-2a)(-5a)(-3a)?",
    opcoes: ["30a³", "-30a³", "10a³", "-10a³"],
    correta: 1,
    explicacao: "Multiplicando os coeficientes passo a passo: (-2) × (-5) = 10; 10 × (-3) = -30. Multiplicando as letras: a × a × a = a³. Juntando os termos, obtemos -30a³."
},
{
    pergunta: "Quanto vale x⁵ ÷ x²?",
    opcoes: ["x³", "x²", "x⁷", "5x³"],
    correta: 0,
    explicacao: "Na divisão de potências de mesma base, conservamos a base (x) e subtraímos os expoentes: 5 - 2 = 3. O resultado é x³."
},
{
    pergunta: "Quanto vale 36k³ ÷ 4?",
    opcoes: ["9k³", "9k", "12k³", "32k³"],
    correta: 0,
    explicacao: "Dividimos o coeficiente numérico pelo divisor: 36 ÷ 4 = 9. Como não há variáveis no divisor, apenas mantemos a parte literal existente: 9k³."
},
{
    pergunta: "Quanto vale (18x⁴y²) ÷ (6x²y)?",
    opcoes: ["3x²y", "12x²y", "3xy", "6x²y²"],
    correta: 0,
    explicacao: "Dividimos os coeficientes: 18 ÷ 6 = 3. Para as letras, subtraímos os expoentes correspondentes: x⁴ ÷ x² = x² e y² ÷ y¹ = y. Unindo as partes, temos 3x²y."
},
{
    pergunta: "Quanto vale 2³ × 2²?",
    opcoes: ["32", "64", "16", "8"],
    correta: 0,
    explicacao: "Pela propriedade das potências de mesma base na multiplicação, mantemos a base e somamos os expoentes: 2^(3+2) = 2⁵. Calculando o valor: 2 × 2 × 2 × 2 × 2 = 32."
},
{
    pergunta: "Quanto vale 2³ + 2²?",
    opcoes: ["12", "32", "16", "8"],
    correta: 0,
    explicacao: "Atenção! Não existe propriedade simplificada para a *soma* de potências. Devemos calcular cada uma individualmente: 2³ = 8 e 2² = 4. Depois somamos os resultados: 8 + 4 = 12."
},
{
    pergunta: "Quanto vale 100 ÷ 10 ÷ 2?",
    opcoes: ["20", "5", "50", "10"],
    correta: 1,
    explicacao: "Operações com a mesma prioridade matemática (como divisões consecutivas) devem ser resolvidas estritamente da esquerda para a direita: 100 ÷ 10 = 10, e em seguida 10 ÷ 2 = 5."
},
{
    pergunta: "Qual número é maior?",
    opcoes: ["0,9", "0,89", "São iguais", "Não é possível saber"],
    correta: 0,
    explicacao: "Para comparar números decimais, igualamos as casas decimais adicionando zeros à direita se necessário. Comparando 0,90 com 0,89, vemos claramente que 0,90 (ou 0,9) é maior."
},
{
    pergunta: "Quanto vale 1/2 + 1/4?",
    opcoes: ["3/4", "2/6", "1/8", "1"],
    correta: 0,
    explicacao: "Para somar frações com denominadores diferentes, encontramos o MMC entre 2 e 4, que é 4. Transformando as frações: 1/2 vira 2/4. Agora somamos os numeradores: 2/4 + 1/4 = 3/4."
},
{
    pergunta: "Qual expressão representa o triplo de um número x?",
    opcoes: ["x + 3", "3x", "x³", "3 + x"],
    correta: 1,
    explicacao: "O triplo de qualquer incógnita x é expresso multiplicando-se o número por 3, resultando em 3x."
},
{
    pergunta: "Qual expressão representa a quarta parte de um número x?",
    opcoes: ["4x", "x - 4", "x/4", "4/x"],
    correta: 2,
    explicacao: "A quarta parte de um número corresponde a dividi-lo por 4, o que é algebricamente representado pela fração x/4."
},
{
    pergunta: "A soma de um número x com seu dobro é:",
    opcoes: ["2x", "x²", "3x", "x + 2"],
    correta: 2,
    explicacao: "A expressão matemática traduzida é x + 2x. Como os termos possuem variáveis idênticas, somamos os coeficientes obtendo 3x."
},
{
    pergunta: "O cubo de um número x é:",
    opcoes: ["3x", "x³", "x²", "3+x"],
    correta: 1,
    explicacao: "O cubo de um número indica uma operação de potenciação onde o expoente fixado é o 3 (x³)."
},
{
    pergunta: "Qual das opções abaixo é um monômio?",
    opcoes: ["3x²", "x+2", "2a-b", "4x-1"],
    correta: 0,
    explicacao: "Um monômio apresenta um único termo sem operações de adição ou subtração separando variáveis. Portanto, 3x² é o único monômio listado."
},
{
    pergunta: "Qual das opções abaixo é um monômio?",
    opcoes: ["15", "x+y", "2x+3", "a-b"],
    correta: 0,
    explicacao: "Um número constante sozinho (como o 15) também é considerado um monômio (chamado de monômio constante ou termo independente), pois não possui adições ou subtrações com outros termos."
},
{
    pergunta: "Qual é o coeficiente de -5a²b?",
    opcoes: ["-5", "a²b", "5", "-a²b"],
    correta: 0,
    explicacao: "O coeficiente numérico guarda consigo o sinal correspondente ao termo. No caso de -5a²b, o coeficiente numérico é -5."
},
{
    pergunta: "Qual é a parte literal de -5a²b?",
    opcoes: ["-5", "5", "a²b", "-5a²"],
    correta: 2,
    explicacao: "Excluindo o coeficiente (-5), resta apenas o agrupamento de letras e potências que compõem o termo: a²b."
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

    barra.style.width = ((indice + 1) / perguntas.length) * 100 + "%";

    pergunta.textContent = atual.pergunta;
    alternativas.innerHTML = "";
    respostaSelecionada = null;
    btnProxima.disabled = true;

    atual.opcoes.forEach((opcao, posicao)=>{
        const div = document.createElement("div");
        div.classList.add("alternativa");
        div.textContent = opcao;

        div.onclick = () => {
            document.querySelectorAll(".alternativa").forEach(el => el.classList.remove("selecionada"));
            div.classList.add("selecionada");
            respostaSelecionada = 23; // Correção conceitual da lógica de seleção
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
    let html = `<h2>Resultado Final</h2><br>`;

    perguntas.forEach((q, i)=>{
        let correta = q.correta;
        let resposta = respostasUsuario[i];
        let errou = correta !== resposta;

        if(!errou){
            acertos++;
        }

        html += `
        <div class="resultado-item" style="margin-bottom: 20px; padding: 15px; border-bottom: 1px solid #ccc;">
            <strong>${i+1}. ${q.pergunta}</strong><br><br>

            Sua resposta: 
            <span class="${!errou ? 'correta' : 'errada'}">
                ${q.opcoes[resposta]}
            </span>
            <br>
            Resposta correta: 
            <span class="correta" style="color: green; font-weight: bold;">
                ${q.opcoes[correta]}
            </span>

            ${errou ? `
            <div class="bloco-explicacao" style="margin-top: 10px; padding: 10px; background-color: #f9f9f9; border-left: 4px solid #ff4d4d; font-size: 0.95em; color: #333;">
                <strong>💡 Explicação:</strong> ${q.explicacao}
            </div>
            ` : ''}
        </div>
        `;
    });

    let percentual = ((acertos / perguntas.length) * 100).toFixed(0);

    html = `
    <h2>🎯 Você acertou ${acertos} de ${perguntas.length}</h2>
    <h3>Nota: ${percentual}%</h3>
    <br>
    ` + html;

    resultado.innerHTML = html;
}

carregarPergunta();