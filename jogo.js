const readline = require('readline-sync');
const fs = require('fs');
const path = require('path');

// Nome do arquivo para persistência do ranking
const RANKING_FILE = path.join(__dirname, 'ranking.json');

// Banco de dados de palavras (20 palavras, 3 categorias, com dicas)
const bancoPalavras = [
  { palavra: 'COMPUTADOR', categoria: 'Tecnologia', dica: 'Equipamento essencial para programar.' },
  { palavra: 'INTERNET', categoria: 'Tecnologia', dica: 'A rede mundial de computadores.' },
  { palavra: 'ALGORITMO', categoria: 'Tecnologia', dica: 'Sequência de passos lógicos para resolver um problema.' },
  { palavra: 'PROGRAMADOR', categoria: 'Tecnologia', dica: 'O profissional que transforma café em código.' },
  { palavra: 'BANCO DE DADOS', categoria: 'Tecnologia', dica: 'Onde as informações do sistema ficam armazenadas.' },
  { palavra: 'ROTEADOR', categoria: 'Tecnologia', dica: 'Dispositivo que envia os pacotes de internet pela casa.' },
  { palavra: 'CACHORRO', categoria: 'Animais', dica: 'Considerado o melhor amigo do homem.' },
  { palavra: 'ELEFANTE', categoria: 'Animais', dica: 'O maior mamífero terrestre vivo.' },
  { palavra: 'GIRAFA', categoria: 'Animais', dica: 'Tem um pescoço enorme e manchas no corpo.' },
  { palavra: 'LEAO', categoria: 'Animais', dica: 'Conhecido popularmente como o rei da selva.' },
  { palavra: 'GOLFINHO', categoria: 'Animais', dica: 'Mamífero aquático saltitante e muito inteligente.' },
  { palavra: 'CORUJA', categoria: 'Animais', dica: 'Símbolo da sabedoria, tem hábitos noturnos.' },
  { palavra: 'TARTARUGA', categoria: 'Animais', dica: 'Lenta na terra, ágil na água e vive por muitos anos.' },
  { filename: '', palavra: 'MORANGO', categoria: 'Frutas', dica: 'Fruta vermelha, cheia de sementinhas por fora.' },
  { palavra: 'ABACAXI', categoria: 'Frutas', dica: 'Tem uma coroa e uma casca bem áspera.' },
  { palavra: 'MELANCIA', categoria: 'Frutas', dica: 'Grande, verde por fora, vermelha por dentro e com muita água.' },
  { palavra: 'BANANA', categoria: 'Frutas', dica: 'Rica em potássio e vem em pencas.' },
  { palavra: 'LARANJA', categoria: 'Frutas', dica: 'Famosa pela vitamina C e por sua cor idêntica ao nome.' },
  { palavra: 'MANGA', categoria: 'Frutas', dica: 'Tem um caroço grande e uma polpa amarela bem doce.' },
  { palavra: 'UVA', categoria: 'Frutas', dica: 'Usada para fazer vinho e cresce em cachos.' }
];

// --- FUNÇÕES DE SUPORTE AO RANKING ---
function carregarRanking() {
  try {
    if (fs.existsSync(RANKING_FILE)) {
      const dados = fs.readFileSync(RANKING_FILE, 'utf-8');
      return JSON.parse(dados);
    }
  } catch (error) {
    console.log('Erro ao ler o ranking, iniciando um novo.');
  }
  return [];
}

function salvarNoRanking(nome, pontuacao) {
  let ranking = carregarRanking();
  ranking.push({ nome, pontuacao, data: new Date().toLocaleDateString('pt-BR') });
  ranking.sort((a, b) => b.pontuacao - a.pontuacao);
  ranking = ranking.slice(0, 5); // Mantém Top 5
  fs.writeFileSync(RANKING_FILE, JSON.stringify(ranking, null, 2), 'utf-8');
}

function exibirRanking() {
  const ranking = carregarRanking();
  console.log('\n=================================');
  console.log('      🏆 RANKING TOP 5 🏆        ');
  console.log('=================================');
  if (ranking.length === 0) {
    console.log('Nenhum recorde registrado ainda! Seja o primeiro.');
  } else {
    ranking.forEach((jogador, index) => {
      console.log(`${index + 1}° - ${jogador.nome}: ${jogador.pontuacao} pts (${jogador.data})`);
    });
  }
  console.log('=================================\n');
}

// --- FUNÇÃO PRINCIPAL DO JOGO ---
function jogarForca() {
  console.clear();
  console.log('=================================');
  console.log('    BEM-VINDO AO JOGO DA FORCA   ');
  console.log('=================================');

  exibirRanking();

  // Escolha do modo de jogo
  console.log('Escolha o modo de jogo:');
  console.log('1 - Um Jogador (Contra a máquina)');
  console.log('2 - Dois Jogadores (Um desafia o outro!)');
  let modoJogo = readline.question('Opcao: ').trim();

  while (modoJogo !== '1' && modoJogo !== '2') {
    modoJogo = readline.question('Opcao invalida. Digite 1 ou 2: ').trim();
  }

  let nomeJogador1 = 'Jogador 1';
  let nomeJogador2 = 'Jogador 2';
  let pontuacaoTotalJ2 = 0; // No modo 2P, quem pontua é quem adivinha (J2)

  if (modoJogo === '1') {
    nomeJogador2 = readline.question('\nDigite o seu nome: ').trim() || 'Jogador Anonimo';
  } else {
    nomeJogador1 = readline.question('\nNome do Jogador 1 (Quem cria a palavra): ').trim() || 'Desafiador';
    nomeJogador2 = readline.question('Nome do Jogador 2 (Quem adivinha): ').trim() || 'Adivinhador';
  }

  let continuarJogando = true;

  while (continuarJogando) {
    let palavraSecreta = '';
    let dicaPalavra = '';
    let categoriaSelecionada = '';

    if (modoJogo === '1') {
      // --- MODO 1 JOGADOR: SELEÇÃO AUTOMÁTICA ---
      console.clear();
      console.log(`Partida iniciada! Boa sorte, ${nomeJogador2}!`);
      console.log('---------------------------------\n');
      console.log('Escolha uma categoria:');
      console.log('1 - Tecnologia');
      console.log('2 - Animais');
      console.log('3 - Frutas');
      console.log('4 - Sortear Categoria Aleatoria');
      
      let escolha = readline.question('Digite a opcao (1-4): ');
      
      if (escolha === '1') categoriaSelecionada = 'Tecnologia';
      else if (escolha === '2') categoriaSelecionada = 'Animais';
      else if (escolha === '3') categoriaSelecionada = 'Frutas';
      else {
        const categorias = ['Tecnologia', 'Animais', 'Frutas'];
        categoriaSelecionada = categorias[Math.floor(Math.random() * categorias.length)];
        console.log(`\nCategoria sorteada automaticamente: ${categoriaSelecionada}`);
        readline.question('Pressione Enter para continuar...');
      }

      const palavrasFiltradas = bancoPalavras.filter(p => p.categoria === categoriaSelecionada);
      const itemSorteado = palavrasFiltradas[Math.floor(Math.random() * palavrasFiltradas.length)];
      
      palavraSecreta = itemSorteado.palavra;
      dicaPalavra = itemSorteado.dica;

    } else {
      // --- MODO 2 JOGADORES: CAPTURA DO JOGADOR 1 ---
      console.clear();
      console.log('=================================');
      console.log(`       TURNO DE ${nomeJogador1.toUpperCase()} `);
      console.log('=================================');
      console.log(`Avisem o ${nomeJogador2} para olhar para o outro lado!\n`);

      categoriaSelecionada = readline.question('Digite a Categoria da palavra: ').trim() || 'Customizada';
      
      // Valida para não aceitar palavra vazia
      while (!palavraSecreta) {
        palavraSecreta = readline.question('Digite a Palavra Secreta (oculta enquanto digita): ', {
          hideEchoBack: true // Este parâmetro esconde o que está sendo digitado para evitar spoiler!
        }).toUpperCase().trim();
      }

      dicaPalavra = readline.question('Digite uma Dica para esta palavra: ').trim() || 'Sem dicas disponíveis.';
      
      console.log('\nTudo pronto! Passando o teclado para o adivinhador...');
      readline.question('Pressione Enter para comecar a rodada...');
    }

    // --- EXECUÇÃO DA RODADA DA FORCA (COMUM PARA AMBOS OS MODOS) ---
    let letrasTentadas = [];
    let errosRestantes = 6;
    let dicaUtilizada = false;
    let rodadaPontuacao = 100;

    while (errosRestantes > 0) {
      console.clear();
      console.log(`Desafiado: ${nomeJogador2} | Categoria: ${categoriaSelecionada}`);
      if (modoJogo === '2') console.log(`Palavra criada por: ${nomeJogador1}`);
      console.log(`Pontos acumulados nesta sessao: ${pontuacaoTotalJ2} pts\n`);

      // Construção visual da palavra na tela
      let exibicaoPalavra = '';
      for (let letra of palavraSecreta) {
        if (letra === ' ') {
          exibicaoPalavra += '  ';
        } else if (letrasTentadas.includes(letra)) {
          exibicaoPalavra += letra + ' ';
        } else {
          exibicaoPalavra += '_ ';
        }
      }

      console.log(`Palavra: ${exibicaoPalavra.trim()}`);
      console.log(`Letras tentadas: [ ${letrasTentadas.join(', ')} ]`);
      console.log(`Tentativas de erro restantes: ${errosRestantes}`);
      
      if (dicaUtilizada) {
        console.log(`💡 Dica ativada: ${dicaPalavra}`);
      } else {
        console.log(`💡 Digite "DICA" para revelar uma pista (Penalidade: -30 pontos)`);
      }
      console.log('---------------------------------');

      // Condição de Vitória
      const venceu = [...palavraSecreta].every(letra => letra === ' ' || letrasTentadas.includes(letra));
      if (venceu) {
        console.log(`\n🎉 PARABENS, ${nomeJogador2}! Voce desvendou a palavra secreta!`);
        console.log(`Voce ganhou ${rodadaPontuacao} pontos nesta rodada.`);
        pontuacaoTotalJ2 += rodadaPontuacao;
        readline.question('Pressione Enter para continuar...');
        break;
      }

      // Receber palpite do jogador
      let chute = readline.question('Digite uma letra: ').toUpperCase().trim();

      if (chute === 'DICA') {
        if (dicaUtilizada) {
          readline.question('Voce ja usou a dica nesta rodada! Pressione Enter...');
        } else {
          dicaUtilizada = true;
          rodadaPontuacao = Math.max(0, rodadaPontuacao - 30);
          readline.question('Dica liberada! Pressione Enter para ver.');
        }
        continue;
      }

      // Validações básicas de caractere
      if (!chute || chute.length !== 1 || !/[A-ZÁÉÍÓÚÂÊÔÇ]/.test(chute)) {
        readline.question('Entrada invalida. Digite apenas UMA letra valida. Pressione Enter...');
        continue;
      }

      if (letrasTentadas.includes(chute)) {
        readline.question(`Voce ja tentou a letra "${chute}". Pressione Enter...`);
        continue;
      }

      letrasTentadas.push(chute);

      // Verificação de erro
      if (!palavraSecreta.includes(chute)) {
        errosRestantes--;
        rodadaPontuacao = Math.max(0, rodadaPontuacao - 15);
        console.log(`\n❌ A palavra nao contem a letra "${chute}"...`);
        readline.question('Pressione Enter para continuar...');
      }
    }

    // Condição de Derrota
    if (errosRestantes === 0) {
      console.clear();
      console.log('=================================');
      console.log('           GAME OVER             ');
      console.log('=================================');
      if (modoJogo === '2') {
        console.log(`Ponto para o ${nomeJogador1}! A palavra dele era difícil demais.`);
      } else {
        console.log(`Que pena, ${nomeJogador2}! Suas tentativas acabaram.`);
      }
      console.log(`A palavra correta era: ${palavraSecreta}`);
      console.log(`Pontuacao nesta rodada: 0 pontos.`);
      console.log('=================================\n');
      readline.question('Pressione Enter para continuar...');
    }

    let resposta = readline.question('Deseja jogar outra rodada? (S/N): ').toUpperCase().trim();
    if (resposta !== 'S' && resposta !== 'SIM') {
      continuarJogando = false;
    }
  }

  // Finalização do jogo e gravação do Ranking de quem estava adivinhando
  if (pontuacaoTotalJ2 > 0) {
    salvarNoRanking(nomeJogador2, pontuacaoTotalJ2);
  }

  console.clear();
  console.log('=================================');
  console.log('        RESUMO DA PARTIDA        ');
  console.log('=================================');
  console.log(`Modo de Jogo: ${modoJogo === '1' ? 'Solo' : '2 Jogadores'}`);
  console.log(`Adivinhador: ${nomeJogador2}`);
  console.log(`Pontuacao Final Acumulada: ${pontuacaoTotalJ2} pontos`);
  console.log('=================================');
  
  exibirRanking();
  console.log('Obrigado por jogar!');
}

jogarForca();