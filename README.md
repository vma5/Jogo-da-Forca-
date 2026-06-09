# Jogo-da-Forca-
Jogo da Forca em Node.js 🚀

# Jogo da Forca em Node.js 🚀

Atividade prática #08 desenvolvida para aplicar e consolidar os fundamentos de JavaScript rodando diretamente no ambiente de terminal com Node.js.

## 👤 Autor
Victor Martins Almeida

---

## 📜 Regras do Jogo
1. O objetivo é adivinhar a palavra secreta oculta antes de esgotar o limite de erros.
2. Cada palavra pertence a uma categoria específica informada no início da rodada.
3. O jogador possui no máximo **6 tentativas de erro**. Chutar uma letra correta não consome tentativas.
4. Caso a palavra secreta contenha espaços (composta), eles serão exibidos automaticamente na tela.
5. **Ganhar:** Descobrir todas as letras antes de cometer 6 erros.
6. **Perder:** Egotar as 6 tentativas de erro sem desvendar a palavra.

---

## 🎮 Funcionalidades e Customizações Únicas (Bônus Implementados)
Para tornar esta versão do jogo única e cumprir os critérios extras da atividade, os seguintes recursos foram implementados:

* 💡 **Sistema de Dicas (Bônus):** Durante qualquer rodada, o jogador pode digitar o comando `DICA`. Uma dica contextualizada sobre a palavra será exibida na tela. **Penalidade:** O uso da dica reduz instantaneamente 30 pontos da pontuação máxima da rodada atual.
* 🏆 **Ranking Permanente (Bônus):** O jogo salva automaticamente as 5 maiores pontuações em um arquivo local estruturado chamado `ranking.json`. Toda vez que o jogo inicia ou termina, o Top 5 atualizado é exibido na tela.
* 📊 **Sistema Dinâmico de Pontuação:** A pontuação máxima por rodada começa em 100 pontos. Cada erro cometido pelo jogador subtrai 15 pontos do total daquela rodada. O uso da dica subtrai 30 pontos. Ao jogar múltiplas rodadas seguidas, os pontos se acumulam na pontuação final do jogador.

---

## 🕹️ Como Jogar e Executar

### Pré-requisitos
Você precisa ter o **Node.js** instalado na sua máquina.

### Passo a Passo para Execução

1. Clone este repositório para a sua máquina ou baixe os arquivos.
2. Abra o terminal na pasta raiz do projeto.
3. Instale as dependências necessárias executando:
```bash
   npm install

Fontes de Referência e Créditos
Documentação oficial do Node.js sobre o módulo File System (fs): nodejs.org
Biblioteca utilizada para captura assíncrona de inputs no terminal: readline-sync no NPM
MDN Web Docs para manipulação de arrays e métodos como .every(), .filter(), .map().