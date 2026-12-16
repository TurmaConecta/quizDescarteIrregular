# Quiz: Descarte Irregular | CEJAM Conecta

Aplicação web educativa desenvolvida no âmbito do programa **CEJAM Conecta**, voltada à conscientização sobre o descarte irregular de resíduos, coleta seletiva e boas práticas ambientais.

🔗 **Acesse o projeto online:** [turmaconecta.github.io/quizDescarteIrregular](https://turmaconecta.github.io/quizDescarteIrregular/)

---

## ✨ Funcionalidades

- **Quiz interativo (10 perguntas):** perguntas educativas sobre descarte correto de resíduos, com feedback imediato e cálculo de pontuação final.
- **Recorde salvo localmente:** armazenamento da maior pontuação do usuário via `localStorage`, mantendo o progresso mesmo após fechar o navegador.
- **Central de Estudos pesquisável:** 11 tópicos informativos sobre descarte consciente e coleta seletiva com campo de busca em tempo real.
- **Animações fluidas:** transições e efeitos de rolagem implementados com **GSAP** e **ScrollTrigger**.
- **Seção Sobre Nós:** apresentação do projeto e da iniciativa educacional.
- **Design responsivo:** interface adaptada para dispositivos móveis e desktop.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5** (estrutura semântica)
- **CSS3** (layout responsivo e estilização personalizada)
- **JavaScript (Vanilla)** (lógica do quiz, filtro de busca na Central de Estudos e persistência com `localStorage`)
- **GSAP + ScrollTrigger** (animações e interações baseadas em rolagem)
- **GitHub Pages** (hospedagem estática)

---

## 📁 Estrutura do Projeto

```text
quizDescarteIrregular/
├── imagens/
│   ├── iconeCC.png                    # Favicon da página
│   └── descarte-irregular-fundo.jpeg  # Imagem de fundo
├── index.html                         # Estrutura principal (Quiz, Central de Estudos e Sobre Nós)
├── style.css                          # Estilos e responsividade
├── script.js                          # Lógica do quiz, busca e animações GSAP
└── README.md
