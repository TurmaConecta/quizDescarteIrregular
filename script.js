const prefereMenosMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const temGSAP = !prefereMenosMovimento && typeof gsap !== "undefined";
const temScrollTrigger = temGSAP && typeof ScrollTrigger !== "undefined";

if (temScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
}

const CHAVE_RECORDE = "conecta_descarte_irregular_recorde_v1";

const perguntasBase = [
    {
        pergunta: "O que é descarte irregular de resíduos?",
        alternativas: [
            "Separar o lixo reciclável do orgânico.",
            "Jogar resíduos em locais não autorizados.",
            "Utilizar lixeiras públicas corretamente.",
            "Fazer compostagem doméstica."
        ],
        correta: 1,
        explicacao: "Descarte irregular é deixar lixo, entulho ou outros resíduos em locais inadequados e não autorizados."
    },
    {
        pergunta: "Qual é uma consequência do descarte irregular de lixo?",
        alternativas: [
            "Melhora da qualidade da água.",
            "Aumento da biodiversidade.",
            "Entupimento de bueiros e enchentes.",
            "Redução da poluição ambiental."
        ],
        correta: 2,
        explicacao: "O lixo acumulado nas ruas é levado pela chuva, bloqueia bueiros e agrava alagamentos."
    },
    {
        pergunta: "Onde o óleo de cozinha usado deve ser descartado?",
        alternativas: [
            "Na pia da cozinha.",
            "No vaso sanitário.",
            "Em pontos de coleta específicos.",
            "No lixo orgânico."
        ],
        correta: 2,
        explicacao: "O óleo entope encanamentos, polui grandes volumes de água e deve ser armazenado em garrafa PET para entrega em pontos de coleta."
    },
    {
        pergunta: "Qual destes materiais pode causar contaminação do solo quando descartado incorretamente?",
        alternativas: [
            "Folhas secas.",
            "Cascas de frutas.",
            "Pilhas e baterias.",
            "Papel reciclado."
        ],
        correta: 2,
        explicacao: "Pilhas e baterias contêm metais pesados e substâncias tóxicas que contaminam o solo e os lençóis freáticos."
    },
    {
        pergunta: "O descarte irregular de lixo pode favorecer a proliferação de:",
        alternativas: [
            "Polinizadores.",
            "Animais domésticos.",
            "Vetores de doenças, como ratos e mosquitos.",
            "Árvores nativas."
        ],
        correta: 2,
        explicacao: "O acúmulo de resíduos oferece alimento, abrigo e água parada para pragas urbanas e transmissores de doenças."
    },
    {
        pergunta: "Qual atitude ajuda a evitar o descarte irregular?",
        alternativas: [
            "Jogar resíduos em terrenos baldios.",
            "Utilizar os sistemas de coleta adequados.",
            "Abandonar móveis velhos em calçadas.",
            "Descartar eletrônicos em rios."
        ],
        correta: 1,
        explicacao: "Usar a coleta regular, a coleta seletiva e os ecopontos evita a poluição e facilita o reaproveitamento."
    },
    {
        pergunta: "O que deve ser feito com aparelhos eletrônicos quebrados?",
        alternativas: [
            "Jogá-los no lixo comum.",
            "Enterrá-los no quintal.",
            "Levá-los a pontos de coleta de lixo eletrônico.",
            "Descartá-los em áreas verdes."
        ],
        correta: 2,
        explicacao: "Eletrônicos possuem componentes tóxicos e materiais valiosos que exigem descarte e reciclagem especializados."
    },
    {
        pergunta: "Qual é o impacto do descarte irregular em rios e córregos?",
        alternativas: [
            "Aumento da qualidade da água.",
            "Redução da poluição.",
            "Contaminação da água e prejuízo à vida aquática.",
            "Melhora da navegação."
        ],
        correta: 2,
        explicacao: "Os resíduos poluem a água, reduzem o oxigênio e prejudicam diretamente peixes, plantas e a população."
    },
    {
        pergunta: "Quem é responsável pelo descarte correto dos resíduos?",
        alternativas: [
            "Apenas a prefeitura.",
            "Apenas empresas privadas.",
            "Toda a sociedade.",
            "Apenas órgãos ambientais."
        ],
        correta: 2,
        explicacao: "A gestão adequada é uma responsabilidade compartilhada entre cidadãos, empresas e poder público."
    },
    {
        pergunta: "Qual destes resíduos geralmente possui coleta especial?",
        alternativas: [
            "Restos de alimentos.",
            "Papel higiênico usado.",
            "Medicamentos vencidos.",
            "Guardanapos limpos."
        ],
        correta: 2,
        explicacao: "Medicamentos vencidos podem contaminar o solo e a água e devem ser entregues em farmácias ou postos com coleta específica."
    }
];

const conteudos = [
    {
        menu: "01. O que é descarte irregular",
        titulo: "O que é o descarte irregular de resíduos?",
        categoria: "Conceito",
        cor: "#f37c3e",
        corTexto: "#ffffff",
        conteudo: "É o descarte de lixo, entulho, móveis, eletrônicos ou qualquer outro resíduo em locais não autorizados, como terrenos baldios, ruas, rios e áreas verdes.",
        importancia: "Essa prática prejudica o meio ambiente, a saúde pública e a qualidade de vida da população.",
        destaqueTipo: "Dado",
        destaqueTexto: "Milhões de toneladas de resíduos são descartadas inadequadamente todos os anos, causando impactos ambientais significativos."
    },
    {
        menu: "02. Exemplos de descarte irregular",
        titulo: "O que pode ser considerado descarte irregular?",
        categoria: "Identificação",
        cor: "#e05a2b",
        corTexto: "#ffffff",
        conteudo: "Jogar lixo em vias públicas, abandonar entulho em terrenos, descartar móveis velhos em calçadas, lançar resíduos em rios e deixar eletrônicos em locais inadequados.",
        importancia: "Esses resíduos podem contaminar o solo, a água e favorecer a proliferação de pragas urbanas.",
        destaqueTipo: "Exemplo",
        destaqueTexto: "Um sofá abandonado em terreno baldio ou restos de construção descartados em áreas públicas."
    },
    {
        menu: "03. Como descartar corretamente",
        titulo: "Como fazer o descarte correto?",
        categoria: "Boas Práticas",
        cor: "#4ec591",
        corTexto: "#ffffff",
        conteudo: "Separar resíduos recicláveis, utilizar a coleta seletiva, encaminhar eletrônicos para pontos de coleta específicos e contratar serviços autorizados para remoção de entulho.",
        importancia: "O descarte adequado reduz a poluição e permite a reciclagem de materiais.",
        destaqueTipo: "Dica",
        destaqueTexto: "Consulte os ecopontos e programas de coleta seletiva da sua cidade."
    },
    {
        menu: "04. Sequência de descarte",
        titulo: "O que é uma sequência de descarte irregular?",
        categoria: "Recorrência",
        cor: "#d97706",
        corTexto: "#ffffff",
        conteudo: "É a repetição constante do descarte inadequado em um mesmo local, gerando acúmulo progressivo de resíduos.",
        importancia: "Quanto mais resíduos se acumulam, maiores são os riscos ambientais e sanitários.",
        destaqueTipo: "Exemplo",
        destaqueTexto: "Um terreno baldio que recebe lixo regularmente acaba se tornando um lixão clandestino."
    },
    {
        menu: "05. Vetores de doenças",
        titulo: "O descarte irregular favorece a proliferação de:",
        categoria: "Saúde Pública",
        cor: "#c62828",
        corTexto: "#ffffff",
        conteudo: "Vetores de doenças, principalmente ratos, baratas, escorpiões e o mosquito Aedes aegypti.",
        importancia: "Lixo acumulado significa comida, abrigo e água parada: o cenário ideal para dengue, zika, chikungunya e leptospirose.",
        destaqueTipo: "Dado",
        destaqueTexto: "Grande parte dos focos urbanos do mosquito da dengue está associada ao descarte inadequado de resíduos e recipientes que acumulam água."
    },
    {
        menu: "06. Gestão de resíduos",
        titulo: "Gestão de resíduos",
        categoria: "Gestão",
        cor: "#0284c7",
        corTexto: "#ffffff",
        conteudo: "É o conjunto de ações voltadas para coleta, transporte, tratamento, reciclagem e destinação final adequada dos resíduos.",
        importancia: "Uma boa gestão reduz impactos ambientais e melhora a qualidade de vida da população.",
        destaqueTipo: "Benefício",
        destaqueTexto: "Menos lixo em aterros, mais reciclagem e melhor aproveitamento dos recursos."
    },
    {
        menu: "07. Importância dos catadores",
        titulo: "A importância dos catadores",
        categoria: "Impacto Social",
        cor: "#0f766e",
        corTexto: "#ffffff",
        conteudo: "Os catadores coletam, separam e encaminham materiais recicláveis para reaproveitamento.",
        importancia: "Eles contribuem diretamente para a redução do lixo e para a geração de renda por meio da reciclagem.",
        destaqueTipo: "Dado",
        destaqueTexto: "Grande parte dos materiais recicláveis recuperados no Brasil passa pelo trabalho dos catadores."
    },
    {
        menu: "08. Resíduos eletrônicos",
        titulo: "Resíduos eletrônicos",
        categoria: "Lixo Eletrônico",
        cor: "#6d28d9",
        corTexto: "#ffffff",
        conteudo: "Incluem celulares, computadores, televisores, pilhas, baterias e outros equipamentos eletrônicos descartados.",
        importancia: "Esses materiais possuem metais pesados e substâncias tóxicas que podem contaminar o solo e a água.",
        destaqueTipo: "Dica",
        destaqueTexto: "Procure pontos de coleta específicos para eletrônicos e nunca descarte esses itens no lixo comum."
    },
    {
        menu: "09. Coleta especial",
        titulo: "Coleta especial",
        categoria: "Serviço Público",
        cor: "#1d4ed8",
        corTexto: "#ffffff",
        conteudo: "Serviço destinado ao recolhimento de resíduos que exigem tratamento diferenciado, como entulho, móveis, pneus e eletrônicos.",
        importancia: "Evita o descarte irregular e garante a destinação ambientalmente correta dos materiais.",
        destaqueTipo: "Exemplo",
        destaqueTexto: "Ecopontos e programas municipais de recolhimento de volumosos."
    },
    {
        menu: "10. Principais riscos",
        titulo: "Principais riscos do descarte irregular",
        categoria: "Alerta",
        cor: "#b91c1c",
        corTexto: "#ffffff",
        conteudo: "Contaminação do solo e da água, proliferação de doenças, enchentes e degradação ambiental.",
        importancia: "Os impactos afetam tanto o meio ambiente quanto a saúde e a segurança da população.",
        destaqueTipo: "Exemplo",
        destaqueTexto: "Resíduos descartados em bueiros podem causar alagamentos durante períodos de chuva."
    },
    {
        menu: "11. Consequências",
        titulo: "Consequências do descarte irregular",
        categoria: "Legislação",
        cor: "#991b1b",
        corTexto: "#ffffff",
        conteudo: "Problemas de saúde pública, poluição ambiental, prejuízos econômicos e redução da qualidade de vida.",
        importancia: "Além dos danos ambientais, os custos de limpeza e recuperação das áreas afetadas são elevados.",
        destaqueTipo: "Consequência",
        destaqueTexto: "Os responsáveis podem receber multas e outras penalidades previstas na legislação ambiental."
    }
];

// Estado da aplicação
let partida = [];
let perguntaAtual = 0;
let pontos = 0;
let tempo = 0;
let intervalo = null;
let erros = [];
let respondendo = false;
let temaAtual = 0;

// --- UTILITÁRIOS ---
function normalizarTexto(texto) {
    return texto
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();
}

function embaralhar(lista) {
    const copia = [...lista];
    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
}

function prepararPartida() {
    const letras = ["A", "B", "C", "D"];
    return embaralhar(perguntasBase).map(item => {
        const opcoesEmbaralhadas = embaralhar(
            item.alternativas.map((texto, idx) => ({
                texto,
                correta: idx === item.correta
            }))
        );

        return {
            pergunta: item.pergunta,
            alternativas: opcoesEmbaralhadas.map((op, idx) => `${letras[idx]}) ${op.texto}`),
            correta: opcoesEmbaralhadas.findIndex(op => op.correta),
            explicacao: item.explicacao
        };
    });
}

function lerRecorde() {
    try {
        const salvo = localStorage.getItem(CHAVE_RECORDE);
        return salvo ? JSON.parse(salvo) : null;
    } catch {
        return null;
    }
}

function salvarSeForRecorde(novosPontos, novoTempo) {
    const anterior = lerRecorde();
    const bateu =
        !anterior ||
        novosPontos > anterior.pontos ||
        (novosPontos === anterior.pontos && novoTempo < anterior.tempo);

    if (bateu) {
        try {
            localStorage.setItem(CHAVE_RECORDE, JSON.stringify({ pontos: novosPontos, tempo: novoTempo }));
        } catch {
            return false;
        }
    }
    return bateu;
}

function atualizarBadgeRecordeInicial() {
    const el = document.getElementById("recordeInicial");
    const recorde = lerRecorde();
    if (!el || !recorde) return;

    el.textContent = `🏆 Melhor marca: ${recorde.pontos}/${perguntasBase.length} em ${recorde.tempo}s`;
    el.hidden = false;
}

// --- INICIALIZAÇÃO ---
function iniciarSite() {
    atualizarBadgeRecordeInicial();
    renderizarMenuEstudos();
    mostrarConteudo(0, false);

    // Botões do quiz
    document.getElementById("btnIniciar").addEventListener("click", iniciarQuiz);
    document.getElementById("btnProxima").addEventListener("click", avancarPergunta);
    document.getElementById("btnReiniciar").addEventListener("click", reiniciarQuiz);

    // Central de estudos
    document.getElementById("btnTemaAnterior").addEventListener("click", () => mudarTema(-1));
    document.getElementById("btnTemaProximo").addEventListener("click", () => mudarTema(1));
    document.getElementById("buscaEstudos").addEventListener("input", (e) => {
        renderizarMenuEstudos(e.target.value);
    });

    // Atalhos de teclado durante o quiz
    document.addEventListener("keydown", (e) => {
        const telaQuiz = document.getElementById("telaQuiz");
        if (telaQuiz.style.display !== "block") return;

        if (!respondendo && ["1", "2", "3", "4"].includes(e.key)) {
            const indice = Number(e.key) - 1;
            const botoes = document.querySelectorAll("#alternativas .btn-alternativa");
            if (botoes[indice]) botoes[indice].click();
        } else if (respondendo && e.key === "Enter") {
            e.preventDefault();
            avancarPergunta();
        }
    });

    // Menu mobile
    const navbar = document.getElementById("navbar");
    const menuToggle = document.getElementById("menuToggle");
    const navbarLinks = document.getElementById("navbarLinks");
    const linksMenu = document.querySelectorAll(".nav-link");

    menuToggle.addEventListener("click", () => {
        const aberto = navbarLinks.classList.toggle("aberto");
        menuToggle.classList.toggle("aberto", aberto);
        menuToggle.setAttribute("aria-expanded", aberto);
    });

    linksMenu.forEach(link => {
        link.addEventListener("click", () => {
            navbarLinks.classList.remove("aberto");
            menuToggle.classList.remove("aberto");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });

    // Animações GSAP + ScrollTrigger
    if (temGSAP) {
        const tlInicio = gsap.timeline({ defaults: { ease: "power3.out" } });
        tlInicio
            .from("#telaInicial", { opacity: 0, y: 36, scale: 0.97, duration: 0.65 })
            .from("#telaInicial .secao-tag, #telaInicial h1, #telaInicial p", {
                opacity: 0,
                y: 16,
                stagger: 0.08,
                duration: 0.45
            }, "-=0.35")
            .from("#telaInicial .quiz-acoes-iniciais", { opacity: 0, y: 12, duration: 0.35 }, "-=0.2");
    }

    if (temScrollTrigger) {
        const tlEstudos = gsap.timeline({
            scrollTrigger: {
                trigger: "#estudos",
                start: "top 75%",
                toggleActions: "play none none reverse"
            }
        });

        tlEstudos
            .from(".estudos-box", { opacity: 0, y: 45, duration: 0.6, ease: "power3.out" })
            .from(".estudos-menu .card", {
                opacity: 0,
                x: -14,
                stagger: 0.03,
                duration: 0.3,
                ease: "power2.out",
                clearProps: "transform"
            }, "-=0.3")
            .from("#conteudoExtra", { opacity: 0, y: 18, duration: 0.4 }, "-=0.25");

        const tlSobre = gsap.timeline({
            scrollTrigger: {
                trigger: "#sobre",
                start: "top 75%",
                toggleActions: "play none none reverse"
            }
        });

        tlSobre
            .from(".sobre-box", { opacity: 0, y: 45, duration: 0.6, ease: "power3.out" })
            .from(".sobre-item", {
                opacity: 0,
                y: 22,
                stagger: 0.1,
                duration: 0.4,
                ease: "power2.out"
            }, "-=0.3")
            .from(".sobre-box .btn-oficial", {
                opacity: 0,
                scale: 0.94,
                duration: 0.3,
                ease: "back.out(1.4)"
            }, "-=0.15");

        ScrollTrigger.create({
            start: "top -30",
            onEnter: () => navbar.classList.add("scrolled"),
            onLeaveBack: () => navbar.classList.remove("scrolled")
        });

        const ativarLink = (id) => {
            linksMenu.forEach(link => {
                link.classList.toggle("ativo", link.dataset.section === id);
            });
        };

        ["QuizArea", "estudos", "sobre"].forEach(id => {
            ScrollTrigger.create({
                trigger: `#${id}`,
                start: "top 45%",
                end: "bottom 45%",
                onEnter: () => ativarLink(id),
                onEnterBack: () => ativarLink(id)
            });
        });

        window.addEventListener("load", () => ScrollTrigger.refresh());
    } else {
        window.addEventListener("scroll", () => {
            navbar.classList.toggle("scrolled", window.scrollY > 30);
        });
    }
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciarSite);
} else {
    iniciarSite();
}

// --- TROCA DE TELAS ---
function trocarTela(telaSair, telaEntrar, aoEntrar) {
    if (!temGSAP) {
        telaSair.style.display = "none";
        telaEntrar.style.display = "block";
        if (aoEntrar) aoEntrar();
        return;
    }

    gsap.killTweensOf([telaSair, telaEntrar]);
    gsap.to(telaSair, {
        opacity: 0,
        y: -22,
        duration: 0.25,
        ease: "power2.in",
        onComplete: () => {
            telaSair.style.display = "none";
            telaEntrar.style.display = "block";
            if (aoEntrar) aoEntrar();

            gsap.fromTo(
                telaEntrar,
                { opacity: 0, y: 26, scale: 0.98 },
                { opacity: 1, y: 0, scale: 1, duration: 0.4, ease: "power3.out" }
            );
            if (temScrollTrigger) ScrollTrigger.refresh();
        }
    });
}

// --- LÓGICA DO QUIZ ---
function iniciarQuiz() {
    const telaInicial = document.getElementById("telaInicial");
    const telaQuiz = document.getElementById("telaQuiz");
    const telaFinal = document.getElementById("telaFinal");
    const barraProgresso = document.getElementById("barraProgresso");
    const cronometro = document.getElementById("cronometro");

    partida = prepararPartida();
    perguntaAtual = 0;
    pontos = 0;
    tempo = 0;
    erros = [];
    respondendo = false;

    barraProgresso.style.width = "0%";
    cronometro.textContent = "Tempo: 0s";

    clearInterval(intervalo);
    intervalo = setInterval(() => {
        tempo++;
        cronometro.textContent = `Tempo: ${tempo}s`;
    }, 1000);

    const telaAtiva = telaFinal.style.display === "block" ? telaFinal : telaInicial;
    trocarTela(telaAtiva, telaQuiz, mostrarPergunta);
}

function mostrarPergunta() {
    const perguntaElemento = document.getElementById("pergunta");
    const alternativasElemento = document.getElementById("alternativas");
    const contadorPergunta = document.getElementById("contadorPergunta");
    const barraProgresso = document.getElementById("barraProgresso");
    const feedbackBox = document.getElementById("feedbackQuiz");

    respondendo = false;
    feedbackBox.hidden = true;
    alternativasElemento.innerHTML = "";

    const atual = partida[perguntaAtual];
    contadorPergunta.textContent = `Pergunta ${perguntaAtual + 1} de ${partida.length}`;
    perguntaElemento.textContent = `${perguntaAtual + 1}. ${atual.pergunta}`;

    const progresso = (perguntaAtual / partida.length) * 100;
    if (temGSAP) {
        gsap.to(barraProgresso, { width: `${progresso}%`, duration: 0.4, ease: "power2.out" });
    } else {
        barraProgresso.style.width = `${progresso}%`;
    }

    atual.alternativas.forEach((alt, indice) => {
        const botao = document.createElement("button");
        botao.type = "button";
        botao.className = "btn-alternativa";
        botao.textContent = alt;
        botao.addEventListener("click", () => verificarResposta(indice, botao));
        alternativasElemento.appendChild(botao);
    });

    if (temGSAP) {
        gsap.fromTo(
            perguntaElemento,
            { opacity: 0, x: 20 },
            { opacity: 1, x: 0, duration: 0.3, ease: "power2.out" }
        );
        gsap.fromTo(
            "#alternativas .btn-alternativa",
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.28, stagger: 0.05, ease: "power2.out" }
        );
    }
}

function verificarResposta(indiceSelecionado, botaoClicado) {
    if (respondendo) return;
    respondendo = true;

    const atual = partida[perguntaAtual];
    const ehUltima = perguntaAtual === partida.length - 1;
    if (ehUltima) clearInterval(intervalo);

    const botoes = document.querySelectorAll("#alternativas .btn-alternativa");
    const acertou = indiceSelecionado === atual.correta;

    botoes.forEach((btn, idx) => {
        btn.disabled = true;
        if (idx === atual.correta) {
            btn.classList.add("btn-correta");
        } else if (idx === indiceSelecionado) {
            btn.classList.add("btn-errada");
        } else {
            btn.classList.add("apagada");
        }
    });

    if (acertou) {
        pontos++;
        if (temGSAP) {
            gsap.fromTo(botaoClicado, { scale: 1 }, { scale: 1.02, yoyo: true, repeat: 1, duration: 0.14 });
        }
    } else {
        erros.push({
            pergunta: atual.pergunta,
            respostaCorreta: atual.alternativas[atual.correta],
            explicacao: atual.explicacao
        });
        if (temGSAP) {
            gsap.to(botaoClicado, { x: 7, duration: 0.055, repeat: 5, yoyo: true, clearProps: "x" });
        }
    }

    const feedbackBox = document.getElementById("feedbackQuiz");
    const feedbackStatus = document.getElementById("feedbackStatus");
    const feedbackTexto = document.getElementById("feedbackTexto");
    const btnProxima = document.getElementById("btnProxima");

    feedbackBox.classList.toggle("erro-feedback", !acertou);
    feedbackStatus.textContent = acertou ? "Resposta correta!" : "Quase lá!";
    feedbackTexto.textContent = atual.explicacao;
    btnProxima.textContent = ehUltima ? "Ver resultado →" : "Próxima pergunta →";
    feedbackBox.hidden = false;

    if (temGSAP) {
        gsap.fromTo(
            feedbackBox,
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" }
        );
    }
}

function avancarPergunta() {
    perguntaAtual++;
    if (perguntaAtual < partida.length) {
        mostrarPergunta();
    } else {
        finalizarQuiz();
    }
}

function finalizarQuiz() {
    clearInterval(intervalo);
    const telaQuiz = document.getElementById("telaQuiz");
    const telaFinal = document.getElementById("telaFinal");
    const barraProgresso = document.getElementById("barraProgresso");
    const placarValor = document.getElementById("placarValor");
    const aproveitamentoValor = document.getElementById("aproveitamentoValor");
    const tempoValor = document.getElementById("tempoValor");
    const relatorioErros = document.getElementById("relatorioErros");
    const badgeRecordeFinal = document.getElementById("badgeRecordeFinal");

    const porcentagem = Math.round((pontos / partida.length) * 100);
    const novoRecorde = salvarSeForRecorde(pontos, tempo);
    atualizarBadgeRecordeInicial();

    if (temGSAP) {
        gsap.to(barraProgresso, { width: "100%", duration: 0.3 });
    } else {
        barraProgresso.style.width = "100%";
    }

    trocarTela(telaQuiz, telaFinal, () => {
        telaFinal.scrollTop = 0;
        badgeRecordeFinal.hidden = !novoRecorde;
        tempoValor.textContent = `${tempo}s`;

        if (temGSAP) {
            const contador = { pts: 0, pct: 0 };
            gsap.to(contador, {
                pts: pontos,
                pct: porcentagem,
                duration: 0.85,
                ease: "power2.out",
                onUpdate: () => {
                    placarValor.textContent = `${Math.round(contador.pts)}/${partida.length}`;
                    aproveitamentoValor.textContent = `${Math.round(contador.pct)}%`;
                }
            });
        } else {
            placarValor.textContent = `${pontos}/${partida.length}`;
            aproveitamentoValor.textContent = `${porcentagem}%`;
        }

        relatorioErros.innerHTML = "";
        if (erros.length > 0) {
            relatorioErros.innerHTML = "<h2>Questões para revisar:</h2>";
            erros.forEach(erro => {
                relatorioErros.innerHTML += `
                    <div class="erro">
                        <h3>${erro.pergunta}</h3>
                        <p><strong>Resposta correta:</strong> ${erro.respostaCorreta}</p>
                        <p><strong>Explicação:</strong> ${erro.explicacao}</p>
                    </div>
                `;
            });

            if (temGSAP) {
                gsap.fromTo(
                    ".erro",
                    { opacity: 0, x: -16 },
                    { opacity: 1, x: 0, stagger: 0.08, duration: 0.35, delay: 0.2, ease: "power2.out" }
                );
            }
        } else {
            relatorioErros.innerHTML = `
                <div class="sucesso-total">
                    🎉 Parabéns! Você acertou todas as questões!
                </div>
            `;
        }
    });
}

function reiniciarQuiz() {
    clearInterval(intervalo);
    const telaFinal = document.getElementById("telaFinal");
    const telaInicial = document.getElementById("telaInicial");
    document.getElementById("barraProgresso").style.width = "0%";
    trocarTela(telaFinal, telaInicial);
}

// --- CENTRAL DE ESTUDOS ---
function renderizarMenuEstudos(filtro = "") {
    const menu = document.getElementById("estudosMenu");
    const termo = normalizarTexto(filtro.trim());
    menu.innerHTML = "";

    const filtrados = conteudos
        .map((item, indice) => ({ item, indice }))
        .filter(({ item }) => {
            if (!termo) return true;
            const textoCompleto = normalizarTexto(
                `${item.menu} ${item.titulo} ${item.categoria} ${item.conteudo} ${item.importancia} ${item.destaqueTexto}`
            );
            return textoCompleto.includes(termo);
        });

    if (filtrados.length === 0) {
        menu.innerHTML = `<p class="busca-vazia">Nenhum tema encontrado para "${filtro}".</p>`;
        return;
    }

    filtrados.forEach(({ item, indice }) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.role = "tab";
        btn.className = "card";
        btn.dataset.index = indice;
        btn.textContent = item.menu;
        btn.style.setProperty("--cor-tema", item.cor);

        const ativo = indice === temaAtual;
        btn.classList.toggle("ativo", ativo);
        btn.setAttribute("aria-selected", ativo);

        btn.addEventListener("click", () => mostrarConteudo(indice));
        menu.appendChild(btn);
    });
}

function mostrarConteudo(indice, animar = true) {
    const item = conteudos[indice];
    if (!item) return;

    temaAtual = indice;

    const painel = document.getElementById("conteudoExtra");
    const corpo = document.getElementById("conteudoAnimado");
    const badge = document.getElementById("temaBadge");
    const contador = document.getElementById("temaContador");
    const titulo = document.getElementById("temaTitulo");
    const conteudo = document.getElementById("temaConteudo");
    const importancia = document.getElementById("temaImportancia");
    const destaqueLabel = document.getElementById("temaDestaqueLabel");
    const destaqueTexto = document.getElementById("temaDestaqueTexto");
    const btnAnterior = document.getElementById("btnTemaAnterior");
    const btnProximo = document.getElementById("btnTemaProximo");

    painel.style.setProperty("--cor-tema", item.cor);
    painel.style.setProperty("--cor-texto-badge", item.corTexto);
    painel.style.setProperty("--cor-destaque-texto", item.cor);

    document.querySelectorAll("#estudosMenu .card").forEach(card => {
        const ativo = Number(card.dataset.index) === indice;
        card.classList.toggle("ativo", ativo);
        card.setAttribute("aria-selected", ativo);
    });

    btnAnterior.disabled = indice === 0;
    btnProximo.disabled = indice === conteudos.length - 1;

    const atualizar = () => {
        badge.textContent = item.categoria;
        contador.textContent = `Tema ${indice + 1} de ${conteudos.length}`;
        titulo.textContent = item.titulo;
        conteudo.textContent = item.conteudo;
        importancia.textContent = item.importancia;
        destaqueLabel.textContent = item.destaqueTipo;
        destaqueTexto.textContent = item.destaqueTexto;
    };

    if (!animar || !temGSAP) {
        atualizar();
        return;
    }

    gsap.killTweensOf(corpo);
    gsap.to(corpo, {
        opacity: 0,
        y: 8,
        duration: 0.15,
        onComplete: () => {
            atualizar();
            gsap.fromTo(
                corpo,
                { opacity: 0, y: -8 },
                { opacity: 1, y: 0, duration: 0.28, ease: "power2.out" }
            );
        }
    });
}

function mudarTema(direcao) {
    const proximo = temaAtual + direcao;
    if (proximo >= 0 && proximo < conteudos.length) {
        mostrarConteudo(proximo);
    }
}
