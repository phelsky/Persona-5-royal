const P5R_DATA = {
  characters: [
    {
      id: "joker",
      name: "Ren Amamiya",
      codename: "Joker",
      personality: "Calmo, observador e aparentemente reservado no dia a dia, mas demonstra uma atitude extremamente confiante, audaciosa e performática como líder dos Phantom Thieves. Ele possui um forte senso de justiça e coragem inabalável.",
      history: "Após ser falsamente acusado de agressão por um político corrupto ao tentar defender uma mulher, Ren foi colocado sob liberdade condicional e transferido para a Shujin Academy em Tóquio. Morando no sótão do Café Leblanc, ele descobre o Metaverse e desperta seu poder.",
      role: "Líder dos Phantom Thieves. Aquele que guia o grupo nas invasões de Palácios e decide as metas dos corações a serem mudados.",
      trivia: [
        "Seu codinome 'Joker' refere-se à sua natureza imprevisível e ao papel de curinga no baralho.",
        "Seus óculos no mundo real são apenas de vidro sem grau, usados para parecer mais inofensivo e comum.",
        "Ele é o único do grupo capaz de preparar o famoso café e curry especial do Leblanc."
      ],
      wildCard: {
        description: "Diferente de seus companheiros que possuem uma Persona fixa ligada às suas próprias almas, Joker possui a habilidade do 'Wild Card' (Curinga). Isso permite que ele abrigue múltiplos corações em si mesmo, podendo recrutar, fundir e alternar entre centenas de Personas diferentes durante as batalhas no Metaverse.",
        famousPersonas: [
          {
            name: "Arsène",
            description: "Sua Persona inicial, inspirada no lendário ladrão de colarinho branco Arsène Lupin. Especializada em danos do tipo Curse (Trevas) e agilidade.",
            image: "assets/images/persona_arsene.png"
          },
          {
            name: "Jack Frost",
            description: "O mascote icônico da Atlus. Uma Persona do elemento Ice (Gelo) com aparência de boneco de neve fofo que usa magia Bufu.",
            image: "assets/images/persona_jackfrost.png"
          },
          {
            name: "Alice",
            description: "Uma Persona extremamente poderosa do elemento Curse, inspirada na personagem de Lewis Carroll. Conhecida pela habilidade instantânea 'Die for Me!'.",
            image: "assets/images/persona_alice.png"
          },
          {
            name: "Yoshitsune",
            description: "Inspirada no lendário guerreiro japonês Minamoto no Yoshitsune. Famosa por possuir a habilidade física mais devastadora do jogo: 'Hassou Tobi'.",
            image: "assets/images/persona_yoshitsune.png"
          }
        ]
      },
      personas: {
        base: {
          name: "Arsène",
          origin: "Baseado no famoso personagem literário Arsène Lupin, o Ladrão de Casaca, criado por Maurice Leblanc. Representa a rebeldia contra a autoridade e o roubo virtuoso.",
          element: "Curse (Trevas) e Evasão física.",
          trivia: "Seu design icônico destaca-se por asas negras de demônio, cartola estilizada, salto alto vermelho e gola vitoriana alta."
        },
        evolved: {
          name: "Satanael",
          origin: "Um anjo gnóstico que representa a rebelião definitiva contra uma divindade controladora e a conquista do livre-arbítrio da humanidade.",
          element: "Almighty (Onipotente) e Resistência a quase todos os elementos.",
          trivia: "Sua aparição icônica acontece no clímax da batalha final contra o deus do controle, sendo invocado a partir do desejo de liberdade das pessoas."
        }
      }
    },
    {
      id: "skull",
      name: "Ryuji Sakamoto",
      codename: "Skull",
      personality: "Barulhento, impulsivo e de pavio curto, mas incrivelmente leal, protetor e com um coração de ouro. Ele fala o que pensa sem rodeios e odeia adultos corruptos que abusam de poder.",
      history: "Ex-estrela do clube de atletismo da Shujin Academy. Sua carreira foi arruinada quando o professor Kamoshida o provocou deliberadamente, levando Ryuji a revidar e resultando no fechamento do clube e em sua perna fraturada.",
      role: "O guerreiro de linha de frente dos Phantom Thieves. Fornece poder de ataque físico bruto e suporte moral constante para a equipe.",
      trivia: [
        "Ele é o primeiro a se juntar a Joker na exploração do Metaverse.",
        "Seu amor por ramen é lendário, sendo frequentemente visto arrastando o grupo para comer.",
        "Ele frequentemente grita sobre ser um 'Phantom Thief' em locais públicos, para desespero de Morgana."
      ],
      personas: {
        base: {
          name: "Captain Kidd",
          origin: "Inspirado em William Kidd, um corsário escocês do século XVII que acabou sendo executado por pirataria, tornando-se uma lenda dos mares.",
          element: "Electric (Eletricidade) e Ataques Físicos.",
          trivia: "Ele flutua sobre a proa de um navio pirata negro estilizado com propulsores dourados."
        },
        evolved: {
          name: "Seiten Taisei",
          origin: "O nome em japonês para Sun Wukong, o Rei Macaco da mitologia chinesa, famoso por sua extrema rebeldia contra o Reino Celestial e seus poderes mágicos.",
          element: "Electric avançado e buffs de ataque físico devastadores.",
          trivia: "Ele segura seu bastão de ouro maciço Ruyi Jingu Bang e voa em uma nuvem estilizada com padrões geométricos."
        }
      }
    },
    {
      id: "panther",
      name: "Ann Takamaki",
      codename: "Panther",
      personality: "Gentil, empática, expressiva e determinada. Por sua aparência estrangeira, ela se sentia isolada e incompreendida, mas possui uma grande força interior e luta ferozmente por seus amigos.",
      history: "Uma garota de ascendência americana que trabalha meio período como modelo. Ela era isolada pelos colegas e perseguida por Kamoshida. Ela desperta sua Persona após sua melhor amiga, Shiho, tentar o suicídio devido aos abusos de Kamoshida.",
      role: "A maga de fogo e especialista em distração dos Phantom Thieves. Usa seu charme e chicote para controlar os combates.",
      trivia: [
        "Ela é fluente em inglês, embora admita não ser muito boa em gramática.",
        "Ann adora doces e coisas açucaradas, mas reclama constantemente de ganhar peso facilmente.",
        "Sua roupa no Metaverse (um macacão de couro vermelho com cauda) representa seu desejo de ser uma 'mulher fatal' dominadora."
      ],
      personas: {
        base: {
          name: "Carmen",
          origin: "Inspirada na protagonista da ópera homônima de Georges Bizet. Uma cigana espanhola que valoriza sua liberdade acima de tudo e seduz os homens.",
          element: "Fire (Fogo) e efeitos de status (Dormir/Mudar status de inimigos).",
          trivia: "Ela é representada usando um vestido vermelho gigante e segurando homens-marionete por correntes estilo coleira."
        },
        evolved: {
          name: "Hecate",
          origin: "A deusa grega da magia, bruxaria, da noite, encruzilhadas e fantasmas, frequentemente associada ao submundo.",
          element: "Fire de alto nível e habilidades de cura/suporte mágico.",
          trivia: "Seu visual é decorado com chifres que lembram a lua crescente e ela veste uma capa estilizada repleta de padrões dinâmicos."
        }
      }
    },
    {
      id: "fox",
      name: "Yusuke Kitagawa",
      codename: "Fox",
      personality: "Excêntrico, calmo, intelectual e intensamente dedicado à arte e à beleza estética. Ele vive em seu próprio mundo e costuma gastar todo o seu dinheiro com materiais de arte, esquecendo de comer.",
      history: "Um estudante de arte da Kosei High School. Ele era discípulo de Ichiryusai Madarame, um famoso pintor japonês. Yusuke considerava Madarame um pai, até descobrir que ele roubava o trabalho de seus alunos e os descartava na miséria.",
      role: "O espadachim ágil da equipe. Especializado em ataques físicos múltiplos e precisão cirúrgica de gelo.",
      trivia: [
        "Ele costuma comprar coisas artísticas inúteis (como lagostas vivas para desenhar) em vez de comida de verdade.",
        "Seu visual no Metaverse inclui uma máscara de raposa branca e uma cauda estilizada.",
        "Sua paixão pela arte o faz ver beleza em coisas cotidianas que as pessoas normais consideram estranhas."
      ],
      personas: {
        base: {
          name: "Goemon",
          origin: "Inspirado em Ishikawa Goemon, um lendário fora da lei japonês que roubava ouro e pertences dos ricos para dar aos pobres durante o período Sengoku.",
          element: "Ice (Gelo) e Ataques Físicos Rápidos.",
          trivia: "Ele segura um cachimbo gigante banhado a ouro e possui uma pose dramática de teatro Kabuki."
        },
        evolved: {
          name: "Kamu Susano-o",
          origin: "O deus xintoísta do mar e das tormentas na mitologia japonesa, irmão da deusa do sol Amaterasu, famoso por derrotar a serpente de oito cabeças Orochi.",
          element: "Ice avançado e alta taxa de acertos críticos físicos.",
          trivia: "Seu visual é o de um guerreiro de armadura samurai clássica fundido com uma prancha estilizada que lembra uma onda artística de Hokusai."
        }
      }
    },
    {
      id: "queen",
      name: "Makoto Niijima",
      codename: "Queen",
      personality: "Altamente inteligente, disciplinada, séria e responsável, mas esconde um lado rebelde acumulado por anos de repressão. Quando em combate, ela demonstra um temperamento explosivo e implacável.",
      history: "Presidente do conselho estudantil da Shujin Academy e irmã mais nova da promotora pública Sae Niijima. Pressionada pela escola e pela irmã a ser 'perfeita', ela descobre a verdade sobre os Phantom Thieves e decide confrontá-los antes de se juntar a eles.",
      role: "A estrategista militar e curadora da equipe. Utiliza sua motocicleta no Metaverse para atropelar sombras e curar aliados com magias nucleares.",
      trivia: [
        "Ela pratica Aikido e tem socos físicos extremamente potentes (estilo socos ingleses).",
        "Apesar de sua postura madura, ela tem pavor extremo de fantasmas e do escuro, chegando a se agarrar a Joker quando assustada.",
        "Sua Persona Johanna é a única que funciona literalmente como uma motocicleta montável."
      ],
      personas: {
        base: {
          name: "Johanna",
          origin: "Baseada na lenda da Papisa Joana, uma mulher que teria governado como Papa na Igreja Católica durante a Idade Média disfarçada de homem.",
          element: "Nuclear (Energia Atômica) e Cura de grupo.",
          trivia: "Seu design é único: uma motocicleta prateada com o rosto de uma mulher integrado no farol frontal."
        },
        evolved: {
          name: "Anat",
          origin: "A deusa semítica da guerra e da fertilidade, reverenciada no antigo Egito e na Mesopotâmia por sua fúria protetora e força militar.",
          element: "Nuclear de alto impacto, cura total e buffs defensivos.",
          trivia: "Diferente de Johanna, ela se transforma em um robô gigante humanoide que pode se reconfigurar em um canhão mecânico."
        }
      }
    },
    {
      id: "oracle",
      name: "Futaba Sakura",
      codename: "Oracle",
      personality: "Gênia da computação com severa fobia social e ansiedade. Ela é excêntrica, fala em gírias de videogame/internet, é brincalhona com os amigos mais próximos e adora comer salgadinhos deitada.",
      history: "Filha adotiva de Sojiro Sakura. Após presenciar o suposto suicídio de sua mãe científica, Wakaba Isshiki, ela foi culpada por parentes gananciosos e desenvolveu depressão severa. Ela se trancou em seu quarto por anos até pedir ajuda aos Phantom Thieves.",
      role: "A navegadora e suporte técnico do Metaverse. Ela mapeia os palácios, analisa fraquezas e fornece buffs aleatórios para o grupo.",
      trivia: [
        "Ela não luta diretamente; sua Persona atua como uma nave de suporte e scanner tridimensional.",
        "Seu codinome no Japão é 'Navi' (abreviação de Navigator).",
        "Ela adora apelidar os membros do grupo (chama Yusuke de 'Inari' e Ryuji de 'Blonde')."
      ],
      personas: {
        base: {
          name: "Necronomicon",
          origin: "Inspirada no infame grimório fictício de magia negra criado pelo autor H.P. Lovecraft em seus contos de terror cósmico Cthulhu Mythos.",
          element: "Suporte Total (Análise de fraquezas, cura de SP e escudos ativos).",
          trivia: "Ela tem a forma física de um disco voador alienígena negro com hieróglifos verdes brilhantes em constante rotação."
        },
        evolved: {
          name: "Prometheus",
          origin: "O titã da mitologia grega que roubou o fogo dos deuses para dá-lo à humanidade, permitindo o avanço da civilização e da inteligência.",
          element: "Barreiras ativas contra morte instantânea e aumento massivo de status.",
          trivia: "Ela é representada como uma esfera cibernética envolta por grandes anéis que se abrem para revelar uma cabine holográfica controlada por Futaba."
        }
      }
    },
    {
      id: "noir",
      name: "Haru Okumura",
      codename: "Noir",
      personality: "Educada, gentil, de fala mansa e extremamente refinada, mas com um traço sutil de sadismo em combate. Ela ama jardinagem, tomar chá e tem um grande instinto protetor sobre seus companheiros.",
      history: "A herdeira da gigantesca corporação alimentícia Okumura Foods. Ela era tratada pelo pai ganancioso apenas como uma moeda de troca política para um casamento arranjado abusivo. Ela se alia aos Phantom Thieves para buscar sua própria liberdade.",
      role: "Atacante de suporte pesado. Utiliza armas de fogo pesadas (lança-granadas) e magias de vento e psicocinese para destruir defesas inimigas.",
      trivia: [
        "Ela cultiva vegetais frescos no terraço da Shujin Academy, os quais concedem buffs úteis no Metaverse.",
        "Ela admite que se sente extremamente viva e animada ao usar machados gigantes para golpear inimigos.",
        "Seu sonho é abrir sua própria cafeteria aconchegante, inspirada no estilo tradicional do Leblanc."
      ],
      personas: {
        base: {
          name: "Milady",
          origin: "Inspirada em Milady de Winter, a famosa espiã e antagonista astuta e sedutora do clássico romance Os Três Mosqueteiros de Alexandre Dumas.",
          element: "Psi (Psicocinese) e Barreiras mágicas (Tetrakarn/Makarakarn).",
          trivia: "Uma figura sem rosto usando um vestido de baile gigante vitoriano que esconde um arsenal de metralhadoras sob suas saias."
        },
        evolved: {
          name: "Astarte",
          origin: "Deusa fenícia do amor, da fertilidade e da guerra, considerada a equivalente oriental da deusa mesopotâmica Ishtar.",
          element: "Psi avançado, escudos de barreira total e dano físico com machado.",
          trivia: "Uma deusa estilizada montada em cima de uma lua flutuante de cor vermelha com ornamentos dourados e um vestido negro transparente."
        }
      }
    },
    {
      id: "violet",
      name: "Kasumi Yoshizawa",
      codename: "Violet",
      personality: "Extremamente educada, humilde, trabalhadora e alegre. Ela admira muito Joker, mas esconde profundas inseguranças e traumas sob seu comportamento perfeitamente disciplinado e sorriso brilhante.",
      history: "Uma talentosa ginasta rítmica que entra na Shujin Academy sob uma bolsa especial. Ela se recusa inicialmente a se juntar aos Phantom Thieves por acreditar que as pessoas devem resolver seus próprios problemas, mas acaba envolvida no Metaverse.",
      role: "Atacante física crítica e de luz. Utiliza sua agilidade excepcional de ginasta para esquivar e aplicar ataques críticos rápidos.",
      trivia: [
        "Ela come porções absurdamente gigantescas de comida (mais que três garotos juntos) devido ao seu alto gasto calórico.",
        "Seu estilo estético no Metaverse (incluindo casaco longo e luvas pretas) foi subconscientemente inspirado no visual de Joker.",
        "Seu despertar de Persona em um Palácio desconhecido ocorre mais cedo na história, mas ela se une formalmente apenas mais tarde."
      ],
      personas: {
        base: {
          name: "Cendrillon",
          origin: "Inspirada na personagem folclórica clássica Cinderela (Cendrillon na versão francesa), representando a transformação através da magia e o limite do tempo.",
          element: "Bless (Luz) e Alta Taxa de Acertos Críticos Físicos.",
          trivia: "Ela veste um vestido cintilante feito de vidro azulado com um relógio dourado estilizado marcando quase meia-noite em seu peito."
        },
        evolved: {
          name: "Ella",
          origin: "Representa a identidade verdadeira da Cinderela após se libertar de suas ilusões e aceitar quem ela realmente é, sem precisar de feitiços temporários.",
          element: "Bless divino, imunidade e evasão extrema contra magias inimigas.",
          trivia: "Uma rainha graciosa usando um vestido de noiva branco e prata com estrelas cintilantes caindo ao seu redor."
        }
      }
    }
  ],

  akechi: {
    name: "Goro Akechi",
    codename: "Crow",
    personality: "Conhecido no mundo real como o 'Príncipe Detetive', ele exibe uma persona pública impecável, educada, carismática e justa. No entanto, por trás dessa fachada, esconde-se um jovem calculista, solitário e amargurado com um profundo desejo de vingança.",
    history: "Um estudante do ensino médio que trabalha como detetive consultor para a polícia. Ele investiga os casos de 'colapsos mentais' e os Phantom Thieves, posicionando-se publicamente como oposição a eles, embora frequentemente interaja com Joker de forma amigável.",
    role: "Um combatente híbrido extremamente versátil que utiliza tanto ataques de Luz/Cura quanto de Trevas e dano físico bruto, adaptando-se a qualquer situação no Metaverse.",
    relationshipWithJoker: "Ele vê Joker como seu único rival de verdade e igual intelectual. A relação deles é uma dança complexa de amizade, rivalidade acirrada e uma profunda conexão psicológica mútua estabelecida através de seus encontros casuais no Leblanc e em Tóquio.",
    personas: {
      robinHood: {
        name: "Robin Hood",
        origin: "O lendário herói arqueiro do folclore inglês que roubava dos ricos para dar aos pobres, simbolizando a justiça pública idealizada de Akechi.",
        element: "Bless (Luz) e Almighty (Onipotente).",
        trivia: "Veste uma armadura brilhante branca e vermelha com um visual heroico quase exagerado de super-herói de quadrinhos.",
        image: "assets/images/persona_robinhood.png"
      },
      loki: {
        name: "Loki",
        origin: "O deus nórdico da trapaça, mentira e caos, famoso por sua habilidade de mudar de forma e sua natureza maliciosa contra os deuses de Asgard.",
        element: "Curse (Trevas) e Almighty devastador.",
        trivia: "Possui um visual bizarro e intimidador, com um corpo listrado em preto e branco e chifres retorcidos, representando a verdadeira fúria de Goro.",
        image: "assets/images/persona_loki.png"
      }
    }
  },

  famousPersonas: [
    {
      name: "Arsène",
      origin: "Ladrão de Casaca / Rebeldia",
      type: "Inicial",
      description: "A manifestação do espírito de rebeldia de Joker, com asas negras majestosas e saltos vermelhos extravagantes.",
      image: "assets/images/persona_arsene.png"
    },
    {
      name: "Jack Frost",
      origin: "Mito do Inverno / Fofura",
      type: "Gelo",
      description: "Um elfo brincalhão de gelo que se tornou o mascote oficial da Atlus e o queridinho dos jogadores por sua expressão icônica 'Hee-Ho!'.",
      image: "assets/images/persona_jackfrost.png"
    },
    {
      name: "Alice",
      origin: "Alice no País das Maravilhas / Trevas",
      type: "Morte",
      description: "Uma figura misteriosa com aparência de menina pura, mas que conjura maldições de morte instantânea extremamente poderosas.",
      image: "assets/images/persona_alice.png"
    },
    {
      name: "Yoshitsune",
      origin: "Herói Japonês / Físico",
      type: "Guerreiro",
      description: "O maior espadachim físico do Metaverse, capaz de fatiar hordas de inimigos com sua técnica de oito golpes consecutivos.",
      image: "assets/images/persona_yoshitsune.png"
    }
  ],

  timeline: [
    {
      date: "09 de Abril",
      title: "Chegada a Tóquio",
      description: "Ren Amamiya chega à cidade sob liberdade condicional. O aplicativo misterioso 'Metaverse Navigator' aparece em seu celular pela primeira vez.",
      tag: "Realidade"
    },
    {
      date: "11 de Abril",
      title: "Despertar do Curinga",
      description: "Joker e Ryuji entram acidentalmente no Palácio do Kamoshida. Joker desperta Arsène para salvar suas vidas e fazer seu primeiro pacto.",
      tag: "Metaverse"
    },
    {
      date: "18 de Abril",
      title: "Fundação oficial do Grupo",
      description: "Após Ann se juntar, o grupo cria formalmente os 'Phantom Thieves of Hearts' com o objetivo de roubar os desejos distorcidos de adultos corruptos.",
      tag: "Phantom Thieves"
    },
    {
      date: "05 de Maio",
      title: "Primeira Vitória e Leblanc",
      description: "O primeiro alvo confessa seus crimes publicamente. O Leblanc se torna a base de operações oficial do grupo para planejamento de missões.",
      tag: "Realidade"
    },
    {
      date: "Junho a Outubro",
      title: "Expansão e Grande Fama",
      description: "Novos membros se juntam à equipe (Yusuke, Makoto, Futaba, Haru) enquanto o grupo invade os Palácios de alvos cada vez mais influentes em Tóquio.",
      tag: "Phantom Thieves"
    },
    {
      date: "Novembro",
      title: "O Confronto de Estratégias",
      description: "Os Phantom Thieves realizam um dos roubos mais arriscados para limpar o nome do grupo, resultando em um clímax tenso de inteligência e traição.",
      tag: "Metaverse"
    },
    {
      date: "Dezembro",
      title: "Mudando o Destino do Mundo",
      description: "O grupo desce às profundezas de Mementos para enfrentar a própria raiz do desejo de controle da humanidade e libertar Tóquio de suas correntes.",
      tag: "Metaverse"
    },
    {
      date: "Janeiro (Royal)",
      title: "A Promessa do Terceiro Semestre",
      description: "Um mistério surge em uma Tóquio alterada onde todos os desejos parecem ter se tornado realidade. Os Phantom Thieves precisam escolher entre a ilusão perfeita ou a realidade dolorosa.",
      tag: "Royal"
    }
  ],

  quiz: {
    questions: [
      {
        id: 1,
        question: "Diante de uma injustiça óbvia cometida por alguém poderoso, qual é sua reação imediata?",
        options: [
          { text: "Planejo estrategicamente uma resposta fria e calculada para derrubá-lo dentro das regras.", points: { queen: 3, joker: 1 } },
          { text: "Fico furioso na hora e quero tirar satisfação cara a cara, sem medo das consequências.", points: { skull: 3, fox: 1 } },
          { text: "Conforto quem foi prejudicado primeiro, depois procuro uma forma de ajudar secretamente.", points: { panther: 3, noir: 2 } },
          { text: "Analiso a situação de longe através da internet para descobrir podres que possam ser expostos.", points: { oracle: 3, violet: 1 } }
        ]
      },
      {
        id: 2,
        question: "Como você prefere passar seu tempo livre no fim de semana?",
        options: [
          { text: "Trancado no meu quarto jogando videogame, lendo fóruns e comendo petiscos.", points: { oracle: 3 } },
          { text: "Visitando museus, desenhando ou apreciando exposições de arte e paisagens bonitas.", points: { fox: 3 } },
          { text: "Cuidando de plantas, tomando um chá relaxante ou cozinhando para pessoas queridas.", points: { noir: 3 } },
          { text: "Praticando esportes, correndo ou comendo comidas deliciosas com meus melhores amigos.", points: { skull: 3, violet: 2 } }
        ]
      },
      {
        id: 3,
        question: "Qual dessas funções você assume naturalmente quando trabalha em grupo?",
        options: [
          { text: "O líder que mantém a calma sob pressão e toma as decisões cruciais nos momentos difíceis.", points: { joker: 3 } },
          { text: "O cérebro tático que organiza os prazos, delega tarefas e garante que tudo seja perfeito.", points: { queen: 3 } },
          { text: "Aquele que apoia a todos emocionalmente, melhora o astral e resolve conflitos internos.", points: { panther: 3 } },
          { text: "O especialista que resolve problemas técnicos difíceis que ninguém mais sabe como resolver.", points: { oracle: 3 } }
        ]
      },
      {
        id: 4,
        question: "Escolha um estilo de vestimenta ou acessório que mais combina com seu gosto:",
        options: [
          { text: "Algo elegante, dramático e com um casaco longo de couro escuro chamativo.", points: { joker: 3, fox: 1 } },
          { text: "Um visual rebelde de rua, jaquetas de couro rasgadas, tênis esportivos e atitude punk.", points: { skull: 3 } },
          { text: "Cores vibrantes, roupas de grife modernas ou roupas que expressam bastante personalidade.", points: { panther: 3, violet: 1 } },
          { text: "Roupas extremamente comportadas, clássicas, elegantes ou um uniforme impecável.", points: { queen: 2, noir: 3 } }
        ]
      },
      {
        id: 5,
        question: "Se você pudesse despertar um poder no Metaverse, qual seria sua principal motivação?",
        options: [
          { text: "Proteger pessoas vulneráveis que estão sofrendo o que eu ou meus amigos já sofremos.", points: { panther: 2, skull: 2, violet: 3 } },
          { text: "Conquistar minha própria independência e provar que sou capaz de tomar minhas decisões.", points: { noir: 3, queen: 2 } },
          { text: "Descobrir a verdade oculta por trás das mentiras contadas pela sociedade.", points: { joker: 2, oracle: 2 } },
          { text: "Alcançar a expressão máxima da minha alma e viver de acordo com minha própria estética.", points: { fox: 3 } }
        ]
      }
    ],
    results: {
      joker: {
        name: "Joker (Ren Amamiya)",
        catchphrase: "Show me your true form!",
        persona: "Arsène / Satanael",
        description: "Você é um líder nato, calmo sob pressão e extremamente adaptável (graças ao seu estilo 'Wild Card'). Você atrai as pessoas com seu charme sutil, coragem inabalável e atitude misteriosa.",
        image: "assets/images/joker_result.png"
      },
      skull: {
        name: "Skull (Ryuji Sakamoto)",
        catchphrase: "For real?!",
        persona: "Captain Kidd / Seiten Taisei",
        description: "Você é leal até o fim, enérgico e fala o que pensa. Embora seja impulsivo e possa parecer brigão, seu coração é gigante e você nunca abandona um amigo em apuros.",
        image: "assets/images/skull_result.png"
      },
      panther: {
        name: "Panther (Ann Takamaki)",
        catchphrase: "I'm not your toy!",
        persona: "Carmen / Hecate",
        description: "Você é empático, expressivo e tem uma força interior fantástica. Você se importa muito com a injustiça e usa sua compaixão e determinação para proteger quem ama.",
        image: "assets/images/panther_result.png"
      },
      fox: {
        name: "Fox (Yusuke Kitagawa)",
        catchphrase: "A breathtaking sight!",
        persona: "Goemon / Kamu Susano-o",
        description: "Você é excêntrico, apaixonado por beleza e vive segundo suas próprias regras estéticas. Seu foco mental é incrível, embora você possa parecer um pouco desligado do mundo comum.",
        image: "assets/images/fox_result.png"
      },
      queen: {
        name: "Queen (Makoto Niijima)",
        catchphrase: "Fist of Justice!",
        persona: "Johanna / Anat",
        description: "Você é racional, disciplinado e um estrategista brilhante. Quando as injustiças passam do limite, você desperta uma força avassaladora e lidera com autoridade e justiça.",
        image: "assets/images/queen_result.png"
      },
      oracle: {
        name: "Oracle (Futaba Sakura)",
        catchphrase: "Target locked!",
        persona: "Necronomicon / Prometheus",
        description: "Você é incrivelmente inteligente, criativo e tem mente afiada para tecnologia e lógica. Prefere seu espaço seguro, mas quando se conecta com os outros, é super brincalhão e leal.",
        image: "assets/images/oracle_result.png"
      },
      noir: {
        name: "Noir (Haru Okumura)",
        catchphrase: "Adieu.",
        persona: "Milady / Astarte",
        description: "Você é extremamente educado, gentil e gracioso. No entanto, por trás dessa meiguice, há uma força de vontade de aço e um senso de justiça implacável na hora de punir vilões.",
        image: "assets/images/noir_result.png"
      },
      violet: {
        name: "Violet (Kasumi Yoshizawa)",
        catchphrase: "I will rise above!",
        persona: "Cendrillon / Ella",
        description: "Você é incrivelmente dedicado, polido e busca sempre a perfeição naquilo que faz. Seu espírito gracioso e resiliente ajuda você a superar qualquer obstáculo, por maior que seja.",
        image: "assets/images/violet_result.png"
      }
    }
  }
};
