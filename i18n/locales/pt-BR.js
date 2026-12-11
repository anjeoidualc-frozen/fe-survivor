/* Fé Survivor — i18n/locales/pt-BR.js
   Catálogo-base (idioma padrão e fallback). Somente dados de localização; nenhuma lógica de gameplay.
   Chaves estáveis: categorias + IDs existentes do jogo. Nunca use a frase como chave. */
FEI18N.registerLocale("pt-BR", {
  "meta": {
    "name": "Portuguese (Brazil)",
    "nativeName": "Português (Brasil)",
    "direction": "ltr",
    "intlLocale": "pt-BR",
    "flag": "BR",
    "status": "complete"
  },
  "translations": {
    "settings": {
      "tabs": {
        "language": "Idioma",
        "audio": "Áudio",
        "video": "Vídeo",
        "controls": "Controles",
        "access": "Acessibilidade",
        "about": "Sobre",
        "account": "Conta"
      },
      "language": {
        "title": "Idioma",
        "desc": "Escolha o idioma do jogo",
        "applied": "Idioma alterado",
        "hint": "O jogo recarrega rapidamente para aplicar o idioma. Seu progresso é mantido.",
        "applying": "Aplicando idioma…",
        "aiNote": "Tradução feita por um ser humano com o apoio de inteligência artificial generativa.",
        "reportButton": "Informar erro",
        "reportSubject": "Fé Survivor · erro de tradução ({lang})"
      },
      "audio": {
        "music": "Música"
      },
      "video": {
        "quality": {
          "high": {
            "name": "ALTA",
            "desc": "Visual completo. Reduz sozinha se o aparelho engasgar."
          },
          "medium": {
            "name": "MÉDIA",
            "desc": "Menos partículas, sombras suaves e névoa mais leve."
          },
          "saver": {
            "name": "ECONOMIA",
            "desc": "Mais desempenho e bateria: sem brilhos aditivos e com contornos simples."
          },
          "title": "Qualidade gráfica"
        },
        "readability": {
          "standard": {
            "name": "PADRÃO",
            "desc": "Efeitos das suas armas com opacidade normal."
          },
          "enhanced": {
            "name": "REFORÇADA",
            "desc": "Com muitos inimigos, seus efeitos de área ficam mais transparentes e o contorno dos inimigos aparece por cima deles."
          },
          "title": "Legibilidade do combate"
        },
        "hitbox": {
          "label": "Mostrar hitboxes",
          "desc": "Círculos de colisão: inimigos (branco), tiros inimigos (laranja) e herói (verde)"
        },
        "fx": {
          "label": "Efeitos visuais",
          "desc": "Tremor, neblina, flashes e partículas"
        },
        "fog": {
          "label": "Neblina",
          "descOn": "Mínimo 30% (chefe e Hora Final)",
          "descOff": "Ative Efeitos visuais para ajustar"
        },
        "fps": {
          "title": "Limite de FPS",
          "desc": "Ajuda em celulares e PCs fracos",
          "noLimit": "SEM LIMITE"
        },
        "showFps": {
          "label": "Mostrar FPS",
          "desc": "Contador de quadros por segundo na tela de jogo"
        }
      },
      "controls": {
        "touchOnly": " (vale para telas de toque)",
        "attack": {
          "title": "Ataque",
          "descTouch": "Manual: um lado move, o outro mira e atira",
          "descMouse": "Manual: mire com o mouse e clique (segure para repetir)",
          "manual": "Ataque: Manual",
          "auto": "Ataque: Automático"
        },
        "joystick": {
          "title": "Joystick",
          "desc": "Flutuante aparece onde você toca. Fixo fica sempre no mesmo lugar.",
          "fixed": "FIXO",
          "floating": "FLUTUANTE"
        },
        "joystickSide": {
          "title": "Lado do joystick",
          "desc": "Esquerda: move na esquerda, mira na direita. Direita inverte os lados (e os botões de habilidade).",
          "right": "DIREITA",
          "left": "ESQUERDA"
        },
        "vibration": {
          "label": "Vibração",
          "desc": "Dano, habilidades e avisos no celular"
        },
        "vibrationLevel": {
          "low": "FRACA",
          "normal": "NORMAL",
          "strong": "FORTE"
        },
        "vibrationStrength": {
          "title": "Intensidade da vibração",
          "desc": "Duração dos toques de vibração."
        },
        "camera": {
          "title": "Altura da câmera",
          "desc": "Ajuste o zoom durante a pausa; 0× usa o limite mínimo seguro."
        }
      },
      "access": {
        "autoPause": {
          "label": "Pausa automática",
          "desc": "Pausa a partida ao sair do jogo ou trocar de app"
        },
        "tutorial": {
          "title": "Tutorial",
          "desc": "Reveja a partida de introdução. Nada é salvo."
        },
        "howToPlay": {
          "title": "Como jogar",
          "desc": "Controles e objetivo"
        },
        "sansFont": {
          "label": "Fonte sem serifa",
          "desc": "Troca a fonte do jogo pela Inter, sans-serif mais legível em textos pequenos"
        }
      },
      "common": {
        "play": "JOGAR",
        "open": "ABRIR",
        "appOnly": "Disponível apenas no aplicativo instalado.",
        "restore": "RESTAURAR"
      },
      "about": {
        "documents": "Documentos",
        "terms": {
          "title": "Termos de Serviço",
          "soon": "Termos de Serviço em breve."
        },
        "privacy": "Política de privacidade",
        "helpHeading": "Ajuda e avaliação",
        "desktopDemoHeading": "Jogue no desktop - Versão Demonstração de Navegador",
        "rate": {
          "title": "Avaliar o jogo",
          "desc": "Sua avaliação na Play Store ajuda muito",
          "button": "AVALIAR"
        },
        "support": {
          "title": "Suporte ou feedback",
          "desc": "Fale com a gente por e-mail",
          "button": "ENVIAR"
        },
        "social": "Redes sociais",
        "socialSoon": "{name}: link em breve."
      },
      "account": {
        "appVersion": "Versão do app",
        "playerId": {
          "title": "ID do jogador",
          "desc": "Informe este ID ao falar com o suporte. Toque para copiar.",
          "copied": "ID copiado!"
        },
        "cloud": {
          "heading": "Backup na nuvem",
          "status": "Google Play Games: {state}. {backup}",
          "connected": "conectado",
          "disconnected": "não conectado",
          "lastBackup": "Último backup: {date}.",
          "noBackup": "Nenhum backup feito neste aparelho.",
          "save": {
            "title": "Salvar na nuvem",
            "button": "SALVAR",
            "busy": "SALVANDO…"
          },
          "restore": {
            "title": "Restaurar da nuvem",
            "desc": "Substitui o progresso deste aparelho pelo backup. As compras são mantidas.",
            "busy": "BUSCANDO…"
          },
          "auto": {
            "label": "Backup automático",
            "desc": "Salva sozinho ao fim de cada partida"
          }
        },
        "purchases": {
          "heading": "Compras",
          "restoreTitle": "Restaurar compras",
          "restoreDesc": "Recupere \"Remover anúncios\" e pacotes comprados nesta conta Google.",
          "restoreBusy": "VERIFICANDO…"
        },
        "data": {
          "heading": "Dados",
          "delete": "APAGAR",
          "confirm": "TOQUE DE NOVO",
          "deleteTitle": "Apagar progresso",
          "deleteDesc": "Remove o progresso deste aparelho. As compras são mantidas.",
          "deleteFail": "Não foi possível apagar o progresso agora. Tente de novo."
        }
      }
    },
    "content": {
      "heroes": {
        "davi": {
          "name": "Davi",
          "role": "Pastor de ovelhas",
          "bonus": "+10% de dano · coleta 30% maior",
          "profile": {
            "grace": {
              "n": "Pastor Atento",
              "d": "Recupera 10 de Salvação a cada 25 s."
            },
            "perks": {
              "0": {
                "name": "Fortificado",
                "desc": "+10 de Salvação máxima"
              },
              "1": {
                "name": "Mira Firme",
                "desc": "+8% de dano"
              },
              "2": {
                "name": "Rei de Israel",
                "desc": "+10% de Fé ganha"
              }
            }
          },
          "power": {
            "n": "Pedra Lisa",
            "d": "A cada 5ª pedra da Funda causa o triplo de dano e atravessa mais inimigos."
          }
        },
        "paulo": {
          "name": "Paulo",
          "role": "Apóstolo",
          "bonus": "+15% de dano",
          "profile": {
            "grace": {
              "n": "Armadura Firme",
              "d": "+8% de chance de bloquear golpes."
            },
            "perks": {
              "0": {
                "name": "Fortificado",
                "desc": "+10 de Salvação máxima"
              },
              "1": {
                "name": "Palavra Afiada",
                "desc": "+8% de dano"
              },
              "2": {
                "name": "Carreira Acabada",
                "desc": "+5% de velocidade"
              }
            },
            "role": "Apóstolo",
            "gr": "+8% de chance de bloquear golpes."
          },
          "power": {
            "n": "Ferros Quebrados",
            "d": "Ao ser atingido ou bloquear, libera um tremor que empurra os demônios e acumula Zelo: +6% de dano por acúmulo (até 5, por 6 s)."
          }
        },
        "debora": {
          "name": "Débora",
          "role": "Juíza e profetisa",
          "bonus": "+10% de Fé ganha · −5% de dano",
          "profile": {
            "grace": {
              "n": "Luz da Profetisa",
              "d": "+15% de área das armas."
            },
            "perks": {
              "0": {
                "name": "Fortificada",
                "desc": "+10 de Salvação máxima"
              },
              "1": {
                "name": "Discernimento",
                "desc": "+8% de Fé ganha"
              },
              "2": {
                "name": "Mãe em Israel",
                "desc": "+10% de alcance de coleta"
              }
            },
            "role": "Juíza e profetisa",
            "gr": "+15% de área das armas."
          },
          "power": {
            "n": "Sentença da Palmeira",
            "d": "Demônios que ficam 1,2 s perto de você são julgados e sofrem +30% de dano de todas as fontes. A cada 40 s o Canto de Débora atrai toda a Fé do mapa."
          }
        },
        "sansao": {
          "name": "Sansão",
          "role": "Juiz",
          "bonus": "Golpes empurram 60% mais · −5% de dano",
          "profile": {
            "role": "Juiz",
            "gr": "Golpes empurram 60% mais.",
            "quest": "Derrote 500 inimigos em uma partida",
            "grace": {
              "n": "Força de Sansão",
              "d": "Golpes empurram 60% mais."
            },
            "perks": {
              "0": {
                "name": "Nazireu",
                "desc": "+10 de Salvação máxima"
              },
              "1": {
                "name": "Queixada Pesada",
                "desc": "+8% de dano"
              },
              "2": {
                "name": "Colunas Abaladas",
                "desc": "+10% de alcance de coleta"
              }
            }
          },
          "power": {
            "n": "Fúria Nazireia",
            "d": "Levar dano e derrotar demônios enche a Fúria. Ao encher, o chão treme ao redor e você causa +40% de dano por 8 s."
          }
        },
        "ester": {
          "name": "Ester",
          "role": "Rainha",
          "bonus": "Escudo Divino a cada 60 s",
          "profile": {
            "role": "Rainha",
            "gr": "Escudo Divino de 6 s a cada 60 s.",
            "quest": "Sobreviva até 5:00",
            "grace": {
              "n": "Coragem da Rainha",
              "d": "Escudo Divino de 6 s a cada 60 s."
            },
            "perks": {
              "0": {
                "name": "Favor do Rei",
                "desc": "+10 de Salvação máxima"
              },
              "1": {
                "name": "Jejum de Três Dias",
                "desc": "+8% de Fé ganha"
              },
              "2": {
                "name": "Para Tal Tempo",
                "desc": "+5% de velocidade"
              }
            }
          },
          "power": {
            "n": "Decreto Real",
            "d": "Quando o Escudo Divino é ativado (a cada 60 s), um decreto paralisa os demônios próximos por 2 s e atrai as moedas."
          }
        },
        "elias": {
          "name": "Elias",
          "role": "Profeta",
          "bonus": "Fogo de Pentecostes já no nível 2 · +10% de dano",
          "profile": {
            "role": "Profeta",
            "startWeapon": "Fogo de Pentecostes (Nv 2)",
            "gr": "+12% de dano.",
            "quest": "Derrote 3 chefes",
            "grace": {
              "n": "Zelo Ardente",
              "d": "+12% de dano."
            },
            "perks": {
              "0": {
                "name": "Fortificado",
                "desc": "+10 de Salvação máxima"
              },
              "1": {
                "name": "Voz Mansa",
                "desc": "+8% de Fé ganha"
              },
              "2": {
                "name": "Carro de Fogo",
                "desc": "+5% de velocidade"
              }
            }
          },
          "power": {
            "n": "Fogo do Céu",
            "d": "A cada 18 s o fogo do céu cai sobre os demônios mais fortes ao redor e os deixa queimando."
          }
        },
        "mendigo": {
          "name": "Mendigo de Betesda",
          "role": "Herói de desafio",
          "bonus": "Nenhum (−25% dano, −25% Fé, −20% velocidade)",
          "profile": {
            "role": "Herói de desafio"
          }
        },
        "gideao": {
          "name": "Gideão",
          "role": "Juiz",
          "bonus": "Mais um espaço de arma (5 no total)",
          "profile": {
            "role": "Juiz",
            "gr": "Mais um espaço de arma, mas começa com menos Salvação.",
            "grace": {
              "n": "Poucos e Fortes",
              "d": "Mais um espaço de arma (5 no total), mas começa com menos Salvação."
            },
            "perks": {
              "0": {
                "name": "Escolhido",
                "desc": "+10 de Salvação máxima"
              },
              "1": {
                "name": "Espada do Senhor",
                "desc": "+8% de dano"
              },
              "2": {
                "name": "Trezentos Homens",
                "desc": "+10% de alcance de coleta"
              }
            }
          },
          "power": {
            "n": "Luz dos Trezentos",
            "d": "As luzes dos jarros duram 25% mais e têm 10% mais área."
          }
        },
        "pedro": {
          "name": "Pedro",
          "role": "Apóstolo",
          "bonus": "3 trocas de bênçãos grátis por partida",
          "profile": {
            "role": "Apóstolo",
            "gr": "+10% de alcance de coleta.",
            "grace": {
              "n": "Coragem do Pescador",
              "d": "+10% de alcance de coleta."
            },
            "perks": {
              "0": {
                "name": "Rocha",
                "desc": "+10 de Salvação máxima"
              },
              "1": {
                "name": "Redes à Direita",
                "desc": "+8% de dano"
              },
              "2": {
                "name": "Pescador de Homens",
                "desc": "+8% de Fé ganha"
              }
            }
          },
          "power": {
            "n": "Chaves do Reino",
            "d": "Três trocas de bênçãos grátis por partida, sem anúncio."
          }
        },
        "moises": {
          "name": "Moisés",
          "role": "Profeta e libertador",
          "bonus": "As águas se abrem a cada 40 s · −5% de dano",
          "profile": {
            "role": "Profeta e libertador",
            "gr": "+12% de Fé ganha.",
            "grace": {
              "n": "Sabedoria de Anos",
              "d": "+12% de Fé ganha."
            },
            "perks": {
              "0": {
                "name": "Libertador",
                "desc": "+10 de Salvação máxima"
              },
              "1": {
                "name": "Mão Estendida",
                "desc": "+8% de dano"
              },
              "2": {
                "name": "Terra Prometida",
                "desc": "+5% de velocidade"
              }
            }
          },
          "power": {
            "n": "Águas que se Abrem",
            "d": "A cada 40 s as águas se abrem ao redor: empurram os demônios para longe, os deixam lentos e protegem você por 1 s."
          }
        },
        "jonathan": {
          "name": "Jônatas",
          "role": "O Arqueiro da Aliança",
          "bonus": "115% de velocidade de ataque · 12% de crítico · 8% de sorte",
          "profile": {
            "role": "O Arqueiro da Aliança",
            "gr": "+15% de velocidade dos projéteis.",
            "grace": {
              "n": "Olhar do Arqueiro",
              "d": "+15% de velocidade dos projéteis."
            },
            "perks": {
              "0": {
                "name": "Aliança Firme",
                "desc": "+10 de Salvação máxima"
              },
              "1": {
                "name": "Mira Precisa",
                "desc": "+8% de dano"
              },
              "2": {
                "name": "Laço Inquebrável",
                "desc": "+10% de Fé ganha"
              }
            }
          },
          "power": {
            "n": "Flecha de Sinal",
            "d": "A cada 5ª flecha, a Flecha de Sinal atravessa todos os inimigos. Ao atingir um chefe ou alcançar a distância máxima, cria uma zona sagrada por 3 s. Dentro dela: +15% de chance crítica e +20% de alcance de ataque. A Evolução Suprema amplifica a Flecha de Sinal."
          }
        },
        "josue": {
          "name": "Josué",
          "role": "Capitão do Exército do Senhor",
          "bonus": "Trombeta de Jericó no início · +10% de área das armas",
          "profile": {
            "role": "Capitão do Exército do Senhor",
            "gr": "+10% de área das armas.",
            "grace": {
              "n": "Sê Forte e Corajoso",
              "d": "+10% de área das armas."
            },
            "perks": {
              "0": {
                "name": "Capitão Firme",
                "desc": "+10 de Salvação máxima"
              },
              "1": {
                "name": "Sopro Poderoso",
                "desc": "+8% de dano"
              },
              "2": {
                "name": "Sete Voltas",
                "desc": "+5% de velocidade"
              }
            }
          },
          "power": {
            "n": "Marcha de Jericó",
            "d": "Enquanto você se move, a marcha avança. A cada 7 s de marcha o povo grita e a muralha cai: uma onda sagrada fere, empurra e atordoa os demônios ao redor e apaga projéteis inimigos. Parado, a marcha não avança. Se você tiver a Trombeta de Jericó, ela dispara junto."
          }
        },
        "baltasar": {
          "name": "Baltasar",
          "role": "Mago do Oriente",
          "bonus": "Menorá no início · coleta 20% maior · +10% de Fé ganha",
          "profile": {
            "role": "Mago do Oriente",
            "gr": "+15% de alcance de coleta.",
            "grace": {
              "n": "Guiado pela Estrela",
              "d": "+15% de alcance de coleta."
            },
            "perks": {
              "0": {
                "name": "Presente de Ouro",
                "desc": "+10% de Fé ganha"
              },
              "1": {
                "name": "Presente de Incenso",
                "desc": "+8% de dano"
              },
              "2": {
                "name": "Presente de Mirra",
                "desc": "+12 de Salvação máxima"
              }
            }
          },
          "power": {
            "n": "Presentes do Oriente",
            "d": "A cada 12 s a estrela traz um presente, em ciclo. Ouro: atrai toda a Fé e as moedas do mapa e faz chover moedas. Incenso: cura 10% da Salvação e purifica os demônios próximos. Mirra: protege você por 2,5 s."
          }
        },
        "lucifer": {
          "name": "Lúcifer",
          "role": "O Anjo Caído",
          "bonus": "Fogo Infernal no início · troca de forma conforme a Salvação",
          "profile": {
            "role": "O Anjo Caído",
            "gr": "+12% de dano.",
            "grace": {
              "n": "Brilho Enganoso",
              "d": "+12% de dano."
            },
            "perks": {
              "0": {
                "name": "Luz Cativante",
                "desc": "+10 de Salvação máxima"
              },
              "1": {
                "name": "Eloquência da Serpente",
                "desc": "+8% de Fé ganha"
              },
              "2": {
                "name": "Rebelião Ardente",
                "desc": "+8% de dano"
              }
            },
            "unlockHint": "Derrote Lúcifer na Vigília Eterna (30:00)."
          },
          "power": {
            "n": "Queda e Redenção",
            "d": "Com menos de 50% da Salvação você cai: vira o Anjo Caído, com +30% de dano e recarga 15% menor, mas sem regeneração. Ao se recuperar acima de 70%, volta a ser o Anjo de Luz, que regenera Salvação aos poucos."
          }
        },
        "felipe": {
          "name": "Felipe",
          "role": "Evangelista do Caminho",
          "bonus": "Pergaminho de Isaías no início · +8% de velocidade · Arrebatado pelo Espírito a cada 30 s",
          "profile": {
            "role": "Evangelista do Caminho",
            "gr": "+8% de velocidade de movimento.",
            "grace": {
              "n": "Levanta-te e Vai",
              "d": "+8% de velocidade de movimento."
            },
            "perks": {
              "0": {
                "name": "Entendes o que Lês?",
                "desc": "+8% de dano"
              },
              "1": {
                "name": "Aqui Há Água",
                "desc": "+10 de Salvação máxima"
              },
              "2": {
                "name": "Alegria no Caminho",
                "desc": "+10% de Fé ganha"
              }
            }
          },
          "power": {
            "n": "Arrebatado pelo Espírito",
            "d": "A cada 30 s o Espírito do Senhor arrebata você, como a Filipe, para um ponto seguro do mapa, longe dos demônios. Uma luz avisa 1,5 s antes. Ao chegar, uma rajada de luz fere e empurra os demônios próximos, você fica protegido por 1,5 s e o Pergaminho de Isaías dispara na hora."
          }
        }
      },
      "weapons": {
        "sword": {
          "name": "Espada da Palavra",
          "ref": "Hebreus 4:12",
          "desc": "Lança espadas de luz que vão em linha reta contra o inimigo mais próximo.",
          "up": {
            "0": {
              "d": "+4 de dano"
            },
            "1": {
              "d": "+40 de alcance"
            },
            "2": {
              "d": "Recarga 20% menor"
            },
            "3": {
              "d": "+6 de dano"
            },
            "4": {
              "d": "A espada atravessa 1 inimigo"
            }
          }
        },
        "aura": {
          "name": "Aura de Oração",
          "ref": "1 Tessalonicenses 5:17",
          "desc": "Círculo sagrado que fere e retarda demônios próximos.",
          "up": {
            "0": {
              "d": "+10 de raio"
            },
            "1": {
              "d": "+2 de dano"
            },
            "2": {
              "d": "+12 de raio"
            },
            "3": {
              "d": "+3 de dano e lentidão maior"
            },
            "4": {
              "d": "Pulsa mais rápido e +12 de raio"
            }
          }
        },
        "jawbone": {
          "name": "Queixada de Jumento",
          "ref": "Juízes 15:15",
          "desc": "Golpe pesado em arco que empurra os inimigos.",
          "up": {
            "0": {
              "d": "+5 de dano"
            },
            "1": {
              "d": "+8 de alcance"
            },
            "2": {
              "d": "Recarga 20% menor"
            },
            "3": {
              "d": "+7 de dano"
            },
            "4": {
              "d": "Golpeia também para trás"
            }
          }
        },
        "scepter": {
          "name": "Cetro de Coragem",
          "ref": "Ester 5:2",
          "desc": "Raios de coragem caem do céu sobre os inimigos.",
          "up": {
            "0": {
              "d": "+1 raio"
            },
            "1": {
              "d": "+3 de dano"
            },
            "2": {
              "d": "+1 raio"
            },
            "3": {
              "d": "Recarga 20% menor"
            },
            "4": {
              "d": "+1 raio e +4 de dano"
            }
          }
        },
        "jars": {
          "name": "Jarros de Gideão",
          "ref": "Juízes 7:20",
          "desc": "Jarros se quebram e deixam uma luz no chão que fere e atrapalha os demônios.",
          "up": {
            "0": {
              "d": "+1 jarro"
            },
            "1": {
              "d": "+1 de dano"
            },
            "2": {
              "d": "+8 de raio"
            },
            "3": {
              "d": "+1 jarro"
            },
            "4": {
              "d": "+1,5 s de duração e +1 de dano"
            }
          }
        },
        "net": {
          "name": "Rede de Pedro",
          "ref": "João 21:6",
          "desc": "Lança uma rede sobre o maior grupo de demônios, prende-os no lugar e os deixa vulneráveis.",
          "up": {
            "0": {
              "d": "+8 de raio"
            },
            "1": {
              "d": "+0,5 s de prisão"
            },
            "2": {
              "d": "Recarga 20% menor"
            },
            "3": {
              "d": "+5 de dano"
            },
            "4": {
              "d": "+10 de raio e +0,5 s de prisão"
            }
          }
        },
        "staff": {
          "name": "Cajado de Moisés",
          "ref": "Êxodo 14:21",
          "desc": "Abre uma muralha de águas que avança, empurra os demônios para os lados e apaga projéteis inimigos.",
          "up": {
            "0": {
              "d": "+14 de largura"
            },
            "1": {
              "d": "+4 de dano"
            },
            "2": {
              "d": "Recarga 20% menor"
            },
            "3": {
              "d": "Uma segunda muralha segue a primeira"
            },
            "4": {
              "d": "+6 de dano e +18 de largura"
            }
          }
        },
        "covenant_bow": {
          "name": "Arco da Aliança",
          "ref": "1 Samuel 20:20",
          "desc": "Dispara uma flecha veloz e perfurante contra o demônio mais próximo. A cada 5ª flecha, a Flecha de Sinal atravessa todos os inimigos.",
          "up": {
            "0": {
              "d": "+2 de dano"
            },
            "1": {
              "d": "Flechas perfuram +1 inimigo"
            },
            "2": {
              "d": "Recarga 12% menor"
            },
            "3": {
              "d": "Flechas 20% mais velozes"
            },
            "4": {
              "d": "+3 de dano e recarga 10% menor"
            }
          }
        },
        "trumpet": {
          "name": "Trombeta de Jericó",
          "ref": "Josué 6",
          "desc": "Onda sonora que empurra e fere tudo ao redor.",
          "up": {
            "0": {
              "d": "+25 de alcance"
            },
            "1": {
              "d": "+6 de dano"
            },
            "2": {
              "d": "Recarga 20% menor"
            },
            "3": {
              "d": "+25 de alcance"
            },
            "4": {
              "d": "+10 de dano e mais empurrão"
            }
          }
        },
        "menorah": {
          "name": "Menorá",
          "ref": "Êxodo 25:31",
          "desc": "Orbes de luz, como as chamas do candeeiro, giram ao seu redor e queimam tudo o que tocam.",
          "up": {
            "0": {
              "d": "+1 orbe de luz"
            },
            "1": {
              "d": "+2 de dano"
            },
            "2": {
              "d": "+20 de alcance"
            },
            "3": {
              "d": "+1 orbe de luz"
            },
            "4": {
              "d": "+1 orbe de luz e +2 de dano"
            }
          }
        },
        "hellfire": {
          "name": "Fogo Infernal",
          "ref": "Judas 1:6",
          "desc": "Correntes de ferro envoltas em chamas partem de você, prendem os demônios mais próximos, puxam-nos para perto e os deixam queimando.",
          "up": {
            "0": {
              "d": "+1 corrente"
            },
            "1": {
              "d": "+20 de alcance"
            },
            "2": {
              "d": "+4 de dano"
            },
            "3": {
              "d": "Recarga 15% menor"
            },
            "4": {
              "d": "+1 corrente e puxão mais forte"
            }
          }
        },
        "isaiah_scroll": {
          "name": "Pergaminho de Isaías",
          "ref": "Atos 8:30-35",
          "desc": "Arremessa um pergaminho no demônio mais próximo. Ele voa deixando folhas da Palavra pelo caminho e atravessa o primeiro inimigo.",
          "up": {
            "0": {
              "d": "+2 de dano"
            },
            "1": {
              "d": "+1 pergaminho"
            },
            "2": {
              "d": "Recarga 12% menor"
            },
            "3": {
              "d": "Pergaminhos atravessam +1 inimigo"
            },
            "4": {
              "d": "+1 pergaminho e +2 de dano"
            }
          }
        },
        "sling": {
          "name": "Funda de Davi",
          "ref": "1 Samuel 17",
          "desc": "Arremessa pedras no inimigo mais próximo.",
          "up": {
            "0": {
              "d": "+1 pedra"
            },
            "1": {
              "d": "+2 de dano"
            },
            "2": {
              "d": "+1 pedra"
            },
            "3": {
              "d": "Pedras atravessam +1 inimigo"
            },
            "4": {
              "d": "+1 pedra e recarga 20% menor"
            }
          }
        },
        "shield": {
          "name": "Escudo da Fé",
          "ref": "Efésios 6:16",
          "desc": "Escudos giram ao seu redor e bloqueiam dardos inimigos.",
          "up": {
            "0": {
              "d": "+1 escudo"
            },
            "1": {
              "d": "+3 de dano"
            },
            "2": {
              "d": "+1 escudo"
            },
            "3": {
              "d": "Gira mais rápido"
            },
            "4": {
              "d": "+1 escudo e +4 de alcance"
            }
          }
        },
        "dove": {
          "name": "Pomba do Espírito",
          "ref": "Mateus 3:16",
          "desc": "Pombas perseguem e atingem os inimigos.",
          "up": {
            "0": {
              "d": "+1 pomba"
            },
            "1": {
              "d": "+3 de dano"
            },
            "2": {
              "d": "+1 pomba"
            },
            "3": {
              "d": "Recarga 20% menor"
            },
            "4": {
              "d": "+1 pomba e +4 de dano"
            }
          }
        },
        "fire": {
          "name": "Fogo de Pentecostes",
          "ref": "Atos 2:3",
          "desc": "Línguas de fogo descem sobre os inimigos.",
          "up": {
            "0": {
              "d": "+1 chama"
            },
            "1": {
              "d": "+8 de raio"
            },
            "2": {
              "d": "+5 de dano"
            },
            "3": {
              "d": "+1 chama"
            },
            "4": {
              "d": "Recarga 20% menor"
            }
          }
        },
        "angels": {
          "name": "Anjos da Guarda",
          "ref": "Salmos 91:11",
          "desc": "Anjos orbitam você e ferem os demônios que se aproximam.",
          "up": {
            "0": {
              "d": "+1 anjo"
            },
            "1": {
              "d": "+2 de dano"
            },
            "2": {
              "d": "Órbita 25% mais rápida"
            },
            "3": {
              "d": "+1 anjo"
            },
            "4": {
              "d": "+1 anjo e órbita maior (+8)"
            }
          }
        },
        "axe": {
          "name": "Machado de Eliseu",
          "ref": "2 Reis 6:6",
          "desc": "Um machado que vai e volta como bumerangue, ferindo todos pelo caminho.",
          "up": {
            "0": {
              "d": "+1 machado"
            },
            "1": {
              "d": "+4 de dano"
            },
            "2": {
              "d": "+30 de alcance"
            },
            "3": {
              "d": "Recarga 20% menor"
            },
            "4": {
              "d": "+1 machado e +4 de dano"
            }
          }
        },
        "firewall": {
          "name": "Muro de Fogo",
          "ref": "Zacarias 2:5",
          "desc": "Um anel de fogo sagrado se expande ao seu redor e depois retorna, ferindo e retardando os demônios. Quanto mais longe do centro, maior o dano.",
          "up": {
            "0": {
              "d": "+16 de alcance máx."
            },
            "1": {
              "d": "+3 de dano"
            },
            "2": {
              "d": "Recarga 15% menor"
            },
            "3": {
              "d": "+16 de alcance máx. e lentidão maior"
            },
            "4": {
              "d": "+1 anel de fogo e +4 de dano"
            }
          }
        },
        "raven": {
          "name": "Corvo Negro",
          "ref": "1 Reis 17:6",
          "desc": "Um corvo caça o demônio mais forte ao alcance, atravessa os inimigos e volta a você, ferindo de novo na volta. Quem volta com presa traz pão que restaura Salvação.",
          "up": {
            "0": {
              "d": "+1 corvo"
            },
            "1": {
              "d": "+3 de dano"
            },
            "2": {
              "d": "+30 de alcance"
            },
            "3": {
              "d": "Recarga 15% menor"
            },
            "4": {
              "d": "+1 corvo, +3 de dano e perfura +1 inimigo"
            }
          }
        },
        "whip": {
          "name": "Chicote de Cordas",
          "ref": "João 2:15",
          "desc": "Estala em linha longa contra o demônio mais próximo e, logo depois, para o lado oposto, ferindo todos no caminho. Quem apanha 3 vezes é expulso: é arremessado, fica atordoado e sofre dano dobrado.",
          "up": {
            "0": {
              "d": "+2 de dano"
            },
            "1": {
              "d": "+18 de alcance"
            },
            "2": {
              "d": "Recarga 15% menor"
            },
            "3": {
              "d": "+1 chibatada (golpe lateral)"
            },
            "4": {
              "d": "+3 de dano e +18 de alcance"
            }
          }
        }
      },
      "passives": {
        "helmet": {
          "name": "Capacete da Salvação",
          "ref": "Efésios 6:17",
          "desc": "+20 de Salvação máxima e cura 20."
        },
        "belt": {
          "name": "Cinto da Verdade",
          "ref": "Efésios 6:14",
          "desc": "+12% de dano."
        },
        "breast": {
          "name": "Couraça da Justiça",
          "ref": "Efésios 6:14",
          "desc": "+12% de chance de bloquear um golpe (máx. 45%)."
        },
        "boots": {
          "name": "Calçado da Paz",
          "ref": "Efésios 6:15",
          "desc": "+10% de velocidade."
        },
        "grace": {
          "name": "Graça",
          "ref": "Efésios 2:8",
          "desc": "+30% de alcance para coletar fé."
        },
        "hope": {
          "name": "Esperança",
          "ref": "Romanos 15:13",
          "desc": "Recupera Salvação aos poucos."
        },
        "wisdom": {
          "name": "Sabedoria",
          "ref": "Tiago 1:5",
          "desc": "+12% de fé ganha."
        },
        "fasting": {
          "name": "Jejum",
          "ref": "Mateus 6:17",
          "desc": "Recarga das armas 8% menor."
        },
        "watch": {
          "name": "Atalaia",
          "ref": "Ezequiel 33:7",
          "desc": "+20% de alcance de ataque."
        },
        "eagle": {
          "name": "Asas de Águia",
          "ref": "Isaías 40:31",
          "desc": "+15% de alcance de ataque e +5% de velocidade."
        },
        "fervor": {
          "name": "Fervor",
          "ref": "Romanos 12:11",
          "desc": "+10% de velocidade de ataque e projéteis mais rápidos."
        },
        "armadura": {
          "name": "Armadura do Centurião",
          "ref": "Efésios 6:13",
          "desc": "Reduz o dano recebido em 0,75 por nível (máximo 3,75). O dano final nunca fica abaixo de 40% do golpe."
        },
        "coracao": {
          "name": "Coração da Promessa",
          "ref": "Salmos 73:26",
          "desc": "Aumenta a Salvação máxima em 10% por nível (máximo 50%). Não restaura a Salvação atual ao ser adquirido."
        },
        "incenso": {
          "name": "Incenso do Santuário",
          "ref": "Êxodo 30:7-8",
          "desc": "Aumenta em 7% a área dos ataques por nível (máximo 35%)."
        },
        "uncao": {
          "name": "Unção Duradoura",
          "ref": "1 Samuel 16:13",
          "desc": "Aumenta em 8% a duração de zonas, aprisionamentos e efeitos temporários de armas por nível (máximo 40%)."
        },
        "paes": {
          "name": "Pães da Multiplicação",
          "ref": "Marcos 6:41-44",
          "desc": "Armas compatíveis ganham +1 projétil, raio, chama ou invocação por nível. Máximo +2 unidades; não duplica golpes corpo a corpo."
        },
        "alegria": {
          "name": "Óleo da Alegria",
          "ref": "Salmos 45:7",
          "desc": "Aumenta em 5% a sorte por nível, melhorando moderadamente a raridade das cartas e a chance de encontrar itens e cristais especiais (máximo 25%)."
        },
        "provisao": {
          "name": "Bolsa da Provisão",
          "ref": "Provérbios 3:9-10",
          "desc": "Aumenta em 8% as moedas recebidas ao terminar a partida por nível (máximo 40%)."
        },
        "provacao": {
          "name": "Selo da Provação",
          "ref": "Tiago 1:2-4",
          "desc": "Aumenta em 3% a vida e a frequência de aparição dos demônios por nível e em 1,5% a velocidade deles. Máximo +15% de vida e frequência, +7,5% de velocidade."
        },
        "manto": {
          "name": "Manto da Ressurreição",
          "ref": "João 11:25",
          "desc": "Uma vez por partida, ao receber um golpe fatal, retorna com 35% da Salvação máxima e 2,4 s de invulnerabilidade."
        },
        "coroa": {
          "name": "Coroa do Sacerdócio",
          "ref": "Êxodo 29:6",
          "desc": "Aumenta dano, velocidade dos projéteis, área e duração em 3% por nível. No nível 5, os demônios recebem +12% de vida e aparecem +12% mais rápido."
        }
      },
      "actives": {
        "judgment": {
          "n": "Juízo Divino",
          "ref": "Salmos 96:13",
          "d": "Onda sagrada que fere e empurra os demônios.",
          "up": "Dano +35%, alcance +15 e recarga −3 s"
        },
        "refuge": {
          "n": "Refúgio do Altíssimo",
          "ref": "Salmos 91:1",
          "d": "Invencível por 5 s.",
          "up": "+1 s de duração e recarga −4 s"
        },
        "shepherd": {
          "n": "Bênção do Pastor",
          "ref": "Salmos 23:1",
          "d": "Cura 25% da Salvação.",
          "up": "Cura +5% e recarga −3 s"
        },
        "dash": {
          "n": "Corrida de Elias",
          "ref": "1 Reis 18:46",
          "d": "Avança rápido na direção em que você anda e fica invulnerável por instantes.",
          "up": "Distância +20, invulnerabilidade +0,1 s e recarga −1 s"
        },
        "sunstop": {
          "n": "O Sol Parou",
          "ref": "Josué 10:13",
          "d": "O tempo se detém: invulnerável por 3 s e imóvel, mas suas armas continuam atirando.",
          "up": "+0,25 s de duração e recarga −2 s"
        },
        "handsbattle": {
          "n": "Mãos Treinadas",
          "ref": "Salmos 144:1",
          "d": "+100% de velocidade de ataque por 5 s.",
          "up": "+0,5 s de duração e recarga −2 s"
        }
      },
      "demons": {
        "imp": {
          "profileName": "Diabrete",
          "library": {
            "name": "Diabrete",
            "ref": "Mateus 8:31",
            "desc": "Espírito menor que contorna em arco para cercar você."
          },
          "libraryTip": "Chegam aos montes. Não deixe que cerquem você."
        },
        "shade": {
          "profileName": "Sombra",
          "library": {
            "name": "Sombra",
            "ref": "Efésios 6:12",
            "desc": "Poder das trevas que ondula e flutua."
          },
          "libraryTip": "Ondulam ao avançar, o que atrapalha a mira. Armas em área ajudam."
        },
        "bat": {
          "profileName": "Morcego Demoníaco",
          "library": {
            "name": "Morcego demoníaco",
            "ref": "Apocalipse 18:2",
            "desc": "Voa em zigue-zague, em revoadas."
          },
          "libraryTip": "Rápidos e frágeis. Vêm em revoadas: o Escudo da Fé é ótimo contra eles."
        },
        "wraith": {
          "profileName": "Espectro Demoníaco",
          "library": {
            "name": "Espectro Demoníaco",
            "ref": "Efésios 6:12",
            "desc": "Espírito incorpóreo que some e reaparece perto de você, depois de um aviso."
          },
          "libraryTip": "Atravessa você sem empurrar. Quando pisca, afaste-se do círculo azul antes que ele apareça."
        },
        "stalker": {
          "profileName": "Espreitador Sombrio",
          "library": {
            "name": "Espreitador Sombrio",
            "ref": "1 Pedro 5:8",
            "desc": "Fera das trevas que agacha, mira e investe em alta velocidade. Fica exposta logo depois."
          },
          "libraryTip": "Quando agacha e uma linha vermelha aparece, desvie de lado. Depois da investida ele fica parado: é a hora de atacar."
        },
        "brute": {
          "profileName": "Bruto",
          "library": {
            "name": "Bruto",
            "ref": "Marcos 5:3-4",
            "desc": "Lento e resistente; ninguém o podia prender. Lança bolas vermelhas de longe."
          },
          "libraryTip": "Lança bolas vermelhas de longe. Desvie de lado, bloqueie com o Escudo da Fé ou chegue perto e acabe com ele."
        },
        "fangbat": {
          "profileName": "Morcego Sanguinário",
          "library": {
            "name": "Morcego Sanguinário",
            "ref": "Apocalipse 18:2",
            "desc": "Paira e mergulha em linha reta contra você."
          },
          "libraryTip": "A linha vermelha mostra o mergulho. Saia dela e ataque quando ele recuar."
        },
        "bomber": {
          "profileName": "Demônio Explosivo",
          "library": {
            "name": "Demônio Explosivo",
            "ref": "Lucas 8:33",
            "desc": "Explode ao morrer ou ao tocar você: fere inimigos e jogador num raio de 46."
          },
          "libraryTip": "Mate de longe: a explosão fere você e os outros demônios."
        },
        "hexer": {
          "profileName": "Bruxo das Trevas",
          "library": {
            "name": "Bruxo das Trevas",
            "ref": "Deuteronômio 18:10",
            "desc": "Mantém distância e lança um leque de orbes sombrios."
          },
          "libraryTip": "Fica longe e atira em leque. Aproxime-se rápido ou use armas de longo alcance."
        },
        "elite": {
          "profileName": "Demônio Poderoso",
          "library": {
            "name": "Demônio Poderoso",
            "ref": "Daniel 10:13",
            "desc": "Grande; resiste ao empurrão (÷2,5). Solta Fé grande, moedas."
          },
          "libraryTip": "Resistem a empurrões e soltam Fé grande, moedas. Vale o risco."
        },
        "scorp": {
          "profileName": "Escorpião de Sur",
          "library": {
            "name": "Escorpião de Sur",
            "ref": "Deuteronômio 8:15",
            "desc": "Corre pelas dunas e, ao mirar, investe em alta velocidade. Surge em bando durante as tempestades de areia."
          }
        },
        "umbra": {
          "profileName": "Sombra Rastejante",
          "library": {
            "name": "Sombra Rastejante",
            "ref": "Salmos 23:4",
            "desc": "Esconde-se na escuridão e quase não sofre dano longe da luz. Fique perto da sua luz, ou de armas luminosas, para feri-la de verdade."
          }
        },
        "plague_rat": {
          "profileName": "Rato da Praga",
          "library": {
            "name": "Rato da Praga",
            "ref": "Pragas do Egito",
            "desc": "Um roedor veloz que evita o confronto direto e arremessa frascos tóxicos. Mantenha distância das poças verdes para não sofrer dano contínuo."
          },
          "libraryTip": "Recua quando você se aproxima. Desvie do frasco e saia rapidamente da poça tóxica."
        },
        "gelido": {
          "profileName": "Espírito Gélido",
          "library": {
            "name": "Espírito Gélido",
            "ref": "Jó 38:29",
            "desc": "Desliza deixando um rastro de gelo que reduz a sua velocidade e, ao ser destruído, se parte numa poça gelada. Aparece nas noites frias de Belém. Não fique parado sobre o gelo."
          }
        },
        "angel_light": {
          "library": {
            "name": "Serafim Falso",
            "ref": "2 Coríntios 11:14",
            "desc": "Criatura de falsa luz invocada por Lúcifer. Mantém distância e dispara leques de orbes dourados. Parece um anjo fiel, mas serve ao enganador: nem tudo que brilha vem de Deus."
          },
          "libraryTip": "Eles mantêm distância e atiram leques de orbes dourados. Elimine-os com armas de alcance ou avance sobre eles; só aparecem na primeira forma de Lúcifer."
        },
        "abyss_spectre": {
          "library": {
            "name": "Espectro do Abismo",
            "ref": "Efésios 6:12",
            "desc": "Sombra faminta invocada por Lúcifer caído. Fica etérea e muito rápida por instantes ao se aproximar. Elimine-os antes que cerquem você."
          },
          "libraryTip": "São rápidos e ficam etéreos ao se aproximar. Não deixe que se acumulem: use ataques em área enquanto desvia das marcas de Fogo Infernal."
        },
        "movement": {
          "chase": "Persegue em linha reta",
          "wave": "Avança ondulando",
          "swoop": "Voa em zigue-zague",
          "kite": "Mantém distância"
        },
        "abilityText": {
          "flank": "Contorna em arco para cercar você",
          "fuse": "Acelera quando chega perto",
          "phase": "Fica etéreo e mais rápido por instantes",
          "blink": "Some e reaparece perto de você (avisa antes)",
          "dash": "Agacha, mira e investe em alta velocidade; fica exposto depois",
          "dive": "Pairando, mergulha em linha reta contra você",
          "cast": "Mantém distância e atira um leque de orbes",
          "poison_flask": "Mantém distância e arremessa um frasco que deixa uma poça venenosa",
          "stomp": "Pisada em área marcada no chão",
          "nova": "Solta um anel de orbes em todas as direções",
          "frost_trail": "Desliza deixando um rastro de gelo que reduz a sua velocidade; ao morrer, deixa uma poça gelada"
        }
      },
      "bosses": {
        "legiao": {
          "name": "Legião",
          "sub": "Legião me chamo, porque somos muitos. — Marcos 5:9",
          "tip": "Fique em movimento circular e saia das linhas. Os demônios invocados somem com um único acerto.",
          "profileName": "Legião"
        },
        "belzebu": {
          "name": "Belzebu",
          "sub": "O senhor das moscas e príncipe dos demônios",
          "tip": "Os leques são fáceis de desviar de lado. Cuidado com a investida: ela avisa antes.",
          "profileName": "Belzebu"
        },
        "abadom": {
          "name": "Abadom",
          "sub": "O anjo do abismo — Apocalipse 9:11",
          "tip": "Atenção ao teletransporte: ele reaparece perto de você. Fique longe das bordas da arena.",
          "profileName": "Abadom"
        },
        "leviata": {
          "name": "Leviatã",
          "sub": "O monstro das profundezas — Jó 41",
          "tip": "O raio avisa com uma linha vermelha. Saia da linha e volte a atacar.",
          "profileName": "Leviatã"
        },
        "dragao": {
          "name": "O Dragão",
          "sub": "A antiga serpente — Apocalipse 12",
          "tip": "O combate mais longo. Use todas as habilidades ativas e guarde o Refúgio para o raio.",
          "profileName": "O Dragão"
        },
        "patterns": {
          "ring": {
            "name": "Anel de orbes",
            "desc": "Anel de orbes que se espalha em todas as direções."
          },
          "cone": {
            "name": "Leque",
            "desc": "Leque de orbes na sua direção."
          },
          "dash": {
            "name": "Investida",
            "desc": "Uma linha avisa e ele investe em alta velocidade."
          },
          "blink": {
            "name": "Teletransporte",
            "desc": "Some e reaparece perto de você, atirando."
          },
          "fire": {
            "name": "Chamas",
            "desc": "Círculos de fogo marcam o chão e explodem em seguida."
          },
          "beam": {
            "name": "Raio",
            "desc": "Linha vermelha de aviso e depois um raio contínuo."
          },
          "spiral": {
            "name": "Espiral",
            "desc": "Espiral de orbes girando por alguns segundos."
          },
          "summon": {
            "name": "Invocação",
            "desc": "Chama demônios para ajudar."
          }
        },
        "finalBoss": {
          "name": "Lúcifer",
          "sub": "O Anjo de Luz que caiu — Lucas 10:18",
          "ref": "Isaías 14:12-15 · Apocalipse 12:7-9",
          "profileName": "Lúcifer",
          "forms": {
            "0": {
              "name": "O Anjo de Luz",
              "sub": "A falsa perfeição"
            },
            "1": {
              "name": "O Anjo Caído",
              "sub": "A verdadeira natureza"
            }
          },
          "tip": "Duas formas, uma só barra de vida. Na primeira, desvie dos anéis e leques de luz e elimine os Serafins Falsos. Aos 50% ele cai: fuja das áreas marcadas pelo Fogo Infernal."
        },
        "finalPatterns": {
          "lx_halo": {
            "0": "Coroa de Luz",
            "1": "Um anel de orbes dourados se expande, com aberturas para passar."
          },
          "lx_fan": {
            "0": "Leque Radiante",
            "1": "Rajada em cone de orbes de luz na sua direção."
          },
          "lx_blink": {
            "0": "Passo Celestial",
            "1": "Some e reaparece perto de você, avisando antes, e dispara um leque."
          },
          "lx_beam": {
            "0": "Raio da Falsa Luz",
            "1": "Mira uma linha no chão e varre o raio dourado depois do aviso."
          },
          "lx_summon": {
            "0": "Invocar Anjos de Luz",
            "1": "Chama Serafins Falsos que atiram orbes dourados."
          },
          "lx_hellfire": {
            "0": "Fogo Infernal",
            "1": "Marca áreas no chão; elas explodem e ficam em brasas por alguns segundos."
          },
          "lx_spiral": {
            "0": "Espiral das Trevas",
            "1": "Espiral de orbes sombrios girando em volta dele."
          },
          "lx_dash": {
            "0": "Queda do Caído",
            "1": "Investida em linha reta depois de um aviso vermelho."
          },
          "lx_fan2": {
            "0": "Leque Sombrio",
            "1": "Cone largo e denso de orbes escuros."
          },
          "lx_beam2": {
            "0": "Raio Infernal",
            "1": "Dois raios cruzados varrem a arena depois do aviso."
          },
          "lx_summon2": {
            "0": "Invocar Espectros Demoníacos",
            "1": "Chama Espectros do Abismo, rápidos e etéreos."
          }
        }
      },
      "library": {
        "categories": {
          "sling": "Ataque",
          "sword": "Ataque",
          "aura": "Controle",
          "shield": "Defesa",
          "dove": "Ataque",
          "trumpet": "Controle",
          "fire": "Área",
          "jawbone": "Ataque",
          "scepter": "Área",
          "angels": "Defesa",
          "helmet": "Defesa",
          "belt": "Ataque",
          "breast": "Defesa",
          "boots": "Mobilidade",
          "grace": "Coleta",
          "hope": "Defesa",
          "wisdom": "Progressão",
          "fasting": "Ataque",
          "watch": "Alcance",
          "eagle": "Alcance",
          "judgment": "Emergência",
          "refuge": "Defesa",
          "shepherd": "Cura",
          "staff": "Controle",
          "axe": "Ataque",
          "jars": "Área",
          "net": "Controle",
          "menorah": "Defesa",
          "firewall": "Área",
          "dash": "Mobilidade",
          "fervor": "Ataque",
          "armadura": "Defesa",
          "coracao": "Defesa",
          "incenso": "Área",
          "uncao": "Controle",
          "paes": "Ataque",
          "alegria": "Progressão",
          "provisao": "Economia",
          "provacao": "Desafio",
          "manto": "Defesa",
          "coroa": "Equilíbrio",
          "covenant_bow": "Ataque",
          "raven": "Ataque",
          "sunstop": "Defesa",
          "handsbattle": "Ataque",
          "whip": "Ataque",
          "hellfire": "Controle",
          "isaiah_scroll": "Ataque"
        },
        "tips": {
          "sling": "Boa contra grupos pequenos à distância. No nível 6, escolha uma árvore: impacto em área, perfuração ou mira perseguidora; depois libere uma maestria.",
          "sword": "Mira sozinha no inimigo mais próximo e voa em linha reta. Com perfuração, atravessa vários inimigos alinhados.",
          "aura": "Dano constante em volta de você e deixa os demônios lentos. Combina com o Calçado da Paz.",
          "shield": "Bloqueia projéteis e fere quem encosta. Forte contra morcegos e chefes que atiram orbes.",
          "angels": "Anjos orbitam você e ferem quem chega perto. No nível máximo, escolha Esquadra, Espadas de Fogo ou Cobertura de Asas.",
          "dove": "Persegue o alvo sozinha. Útil para fugir e continuar causando dano.",
          "raven": "Vai e volta e fere nas duas passagens. Prefere o demônio mais forte por perto, ótimo contra elites e chefes. Cada volta com presa traz pão que cura.",
          "trumpet": "Empurra a multidão e fere tudo ao redor. Salva quando você está cercado.",
          "fire": "As chamas caem em área depois de um aviso. Excelente contra brutos e inimigos lentos.",
          "jawbone": "Golpe pesado que empurra. Ideal para o Sansão manter os demônios longe.",
          "scepter": "Raios sobre inimigos aleatórios da tela. Muito bom contra hordas espalhadas.",
          "helmet": "Mais Salvação máxima e cura na hora. Boa escolha quando a vida está baixa.",
          "belt": "Aumenta o dano de todas as armas. Vale mais quanto mais armas você tem.",
          "breast": "Chance de bloquear um golpe inteiro. Acumula até 45%.",
          "boots": "Mais velocidade para desviar. Essencial contra chefes.",
          "grace": "Coleta Fé de mais longe e acelera seu nível.",
          "hope": "Recupera Salvação aos poucos; melhora a cada nível.",
          "wisdom": "Mais Fé por cristal. Acelera toda a sua evolução.",
          "fasting": "Todas as armas recarregam mais rápido.",
          "watch": "Aumenta o alcance de ataque. Armas de mira acertam de mais longe.",
          "eagle": "Alcance de ataque e velocidade juntos.",
          "judgment": "Sua saída de emergência: empurra e fere todos ao redor.",
          "refuge": "Invencibilidade curta. Use quando um chefe estiver carregando um ataque.",
          "shepherd": "Cura parte da Salvação. Guarde para quando precisar.",
          "imp": "Chegam aos montes. Não deixe que cerquem você.",
          "shade": "Ondulam ao avançar, o que atrapalha a mira. Armas em área ajudam.",
          "bat": "Rápidos e frágeis. Vêm em revoadas: o Escudo da Fé é ótimo contra eles.",
          "brute": "Lança bolas vermelhas de longe. Desvie de lado, bloqueie com o Escudo da Fé ou chegue perto e acabe com ele.",
          "bomber": "Mate de longe: a explosão fere você e os outros demônios.",
          "elite": "Resistem a empurrões e soltam Fé grande, moedas. Vale o risco.",
          "wraith": "Atravessa você sem empurrar. Quando pisca, afaste-se do círculo azul antes que ele apareça.",
          "stalker": "Quando agacha e uma linha vermelha aparece, desvie de lado. Depois da investida ele fica parado: é a hora de atacar.",
          "fangbat": "A linha vermelha mostra o mergulho. Saia dela e ataque quando ele recuar.",
          "hexer": "Fica longe e atira em leque. Aproxime-se rápido ou use armas de longo alcance.",
          "dash": "Use para atravessar a horda ou sair de uma investida de chefe. Você fica invulnerável durante o avanço.",
          "fervor": "Acelera todas as armas e os projéteis. Soma com o Jejum, até o limite de 60% de recarga a menos.",
          "staff": "Mire em grupos: a muralha empurra os demônios para os lados e apaga os projéteis que ela atravessa. Ótima contra morcegos e chefes que atiram.",
          "axe": "Atinge duas vezes: na ida e na volta. Combina bem com armas que prendem ou empurram os demônios para o caminho do machado.",
          "jars": "A luz do chão fere sem parar quem fica dentro. Funciona melhor com demônios lentos ou presos, como os da Rede de Pedro.",
          "net": "Prende o maior grupo no lugar. Chefes e elites resistem: ficam apenas mais lentos.",
          "firewall": "Um anel de fogo vai e volta ao seu redor. Atinge na ida e na volta, e a borda causa mais dano que o centro. Também destrói projéteis inimigos.",
          "menorah": "Cobre a sua volta o tempo todo. Quanto mais orbes, mais difícil é para os demônios se aproximarem.",
          "armadura": "Reduz parte do dano de golpes fortes. Como o dano mínimo é 1, é especialmente útil contra chefes e inimigos que causam 2 ou mais de dano.",
          "coracao": "Aumenta a Salvação máxima em percentual; não cura a Salvação atual quando é escolhida.",
          "incenso": "Amplia a área de impacto das armas e efeitos que aceitam expansão de área.",
          "uncao": "Estende zonas de dano, redes e outros efeitos temporários de armas.",
          "paes": "Adiciona projéteis, raios, chamas ou invocações às armas compatíveis. Não duplica golpes corpo a corpo.",
          "alegria": "Melhora discretamente as raridades das cartas e a chance de encontrar itens e cristais especiais.",
          "provisao": "Aumenta as moedas convertidas ao fim da partida. Acumula de forma aditiva com os bônus de runas e mundo.",
          "provacao": "Mais demônios, com mais vida e um pouco mais de velocidade. A pressão aumenta, mas também há mais Fé potencial para coletar.",
          "manto": "Salva você de um golpe fatal uma única vez. Retorna com 35% da Salvação máxima e breve invulnerabilidade.",
          "coroa": "Combina quatro bônus ofensivos. No nível máximo, a provação aumenta: demônios recebem mais vida e aparecem mais rápido.",
          "plague_rat": "Recua quando você se aproxima. Desvie do frasco e saia rapidamente da poça tóxica.",
          "sunstop": "Você fica imóvel e dourado enquanto durar, mas suas armas continuam atirando. Use quando um chefe estiver carregando um golpe forte; evite no meio da horda, que espera por você quando o tempo volta.",
          "handsbattle": "Dobra a cadência de todas as armas por alguns segundos. Use ao começar a luta contra um chefe ou quando a tela encher de inimigos.",
          "whip": "Estala em linha longa e depois para o lado oposto: posicione-se para a linha atravessar a horda. Três chibatadas no mesmo demônio o expulsam: ele é arremessado, fica atordoado e sofre dano dobrado.",
          "hellfire": "Arma inicial de Lúcifer. As correntes procuram os demônios mais próximos, puxam-nos para perto e os queimam. Escolha entre prender por mais tempo, explodir os presos ou saltar de demônio em demônio.",
          "angel_light": "Eles mantêm distância e atiram leques de orbes dourados. Elimine-os com armas de alcance ou avance sobre eles; só aparecem na primeira forma de Lúcifer.",
          "abyss_spectre": "São rápidos e ficam etéreos ao se aproximar. Não deixe que se acumulem: use ataques em área enquanto desvia das marcas de Fogo Infernal.",
          "isaiah_scroll": "Lança pergaminhos no demônio mais próximo e deixa folhas da Palavra pelo caminho. No nível 6, escolha uma árvore: compreensão (atravessa e ganha força), folhas ao vento (rastro que fere) ou estrada de Gaza (mais pergaminhos); depois libere uma maestria."
        }
      },
      "evolutions": {
        "sling": {
          "impact": {
            "name": "Impacto do Vale",
            "ref": "1 Samuel 17:49",
            "desc": "A pedra libera uma onda de impacto ao acertar, ferindo inimigos próximos.",
            "node": {
              "name": "Rachadura da Rocha",
              "ref": "1 Samuel 17:49",
              "desc": "A onda de impacto fica maior e mais forte."
            }
          },
          "pierce": {
            "name": "Pedra Perfurante",
            "ref": "1 Samuel 17:49",
            "desc": "As pedras atravessam dois inimigos adicionais na mesma trajetória.",
            "node": {
              "name": "Ímpeto de Golias",
              "ref": "1 Samuel 17:49",
              "desc": "Ganha mais perfuração e causa dano crescente a cada inimigo atravessado."
            }
          },
          "aim": {
            "name": "Olho do Pastor",
            "ref": "1 Samuel 17:40",
            "desc": "As pedras corrigem levemente a trajetória para perseguir inimigos próximos.",
            "node": {
              "name": "Mira Consagrada",
              "ref": "1 Samuel 17:40",
              "desc": "A perseguição fica mais precisa e os projéteis ganham velocidade."
            }
          }
        },
        "weapon": {
          "sword": {
            "paths": {
              "pierce": {
                "name": "Palavra que Penetra",
                "ref": "Hebreus 4:12",
                "desc": "As espadas atravessam mais 2 inimigos, em linha reta.",
                "node": {
                  "name": "Fio Inabalável",
                  "ref": "Hebreus 4:12",
                  "desc": "As espadas atravessam mais 4 inimigos antes de se dissipar."
                }
              },
              "echo": {
                "name": "Eco da Palavra",
                "ref": "Isaías 55:11",
                "desc": "Ao acertar, uma espada-eco é lançada contra outro inimigo próximo, com 52% do dano.",
                "node": {
                  "name": "Palavra Viva",
                  "ref": "Isaías 55:11",
                  "desc": "A espada-eco causa 82% do dano."
                }
              },
              "justice": {
                "name": "Veredito Justo",
                "ref": "Salmos 149:6",
                "desc": "As espadas causam mais dano.",
                "node": {
                  "name": "Juízo Perfeito",
                  "ref": "Salmos 9:8",
                  "desc": "Aumenta novamente o dano das espadas."
                }
              }
            }
          },
          "aura": {
            "paths": {
              "sanctuary": {
                "name": "Santuário Vivo",
                "ref": "Salmos 46:1",
                "desc": "A Aura de Oração alcança uma área muito maior ao redor do herói.",
                "node": {
                  "name": "Lugar Santíssimo",
                  "ref": "Salmos 46:1",
                  "desc": "A área da aura cresce ainda mais."
                }
              },
              "pulse": {
                "name": "Pulso de Oração",
                "ref": "1 Tessalonicenses 5:17",
                "desc": "A aura emite periodicamente uma onda sagrada que fere os inimigos próximos.",
                "node": {
                  "name": "Clamor Contínuo",
                  "ref": "1 Tessalonicenses 5:17",
                  "desc": "As ondas surgem mais vezes e causam mais dano."
                }
              },
              "stillness": {
                "name": "Paz que Refreia",
                "ref": "João 14:27",
                "desc": "Os inimigos dentro da aura ficam mais lentos e recebem dano adicional.",
                "node": {
                  "name": "Paz Dominante",
                  "ref": "João 14:27",
                  "desc": "A lentidão e o dano adicional aumentam."
                }
              }
            }
          },
          "shield": {
            "paths": {
              "bastion": {
                "name": "Bastião da Fé",
                "ref": "Efésios 6:16",
                "desc": "Um escudo adicional passa a girar ao redor do herói.",
                "node": {
                  "name": "Muralha da Fé",
                  "ref": "Efésios 6:16",
                  "desc": "Dois escudos adicionais protegem o herói."
                }
              },
              "orbit": {
                "name": "Órbita Celestial",
                "ref": "Salmos 91:4",
                "desc": "Os escudos giram mais depressa e cobrem um círculo maior.",
                "node": {
                  "name": "Firmamento Guardião",
                  "ref": "Salmos 91:4",
                  "desc": "A órbita fica ainda mais rápida e ampla."
                }
              },
              "retribution": {
                "name": "Retorno do Escudo",
                "ref": "Provérbios 20:22",
                "desc": "Os escudos causam mais dano quando atingem os inimigos.",
                "node": {
                  "name": "Defesa Vitoriosa",
                  "ref": "Provérbios 20:22",
                  "desc": "Os escudos causam ainda mais dano."
                }
              }
            }
          },
          "angels": {
            "paths": {
              "host": {
                "name": "Esquadra Celeste",
                "ref": "Lucas 2:13",
                "desc": "Um anjo adicional une-se à órbita.",
                "node": {
                  "name": "Multidão dos Céus",
                  "ref": "Lucas 2:13",
                  "desc": "Mais um anjo se junta à guarda."
                }
              },
              "war": {
                "name": "Espadas de Fogo",
                "ref": "Gênesis 3:24",
                "desc": "Os anjos giram mais rápido e causam mais dano.",
                "node": {
                  "name": "Querubins em Armas",
                  "ref": "Gênesis 3:24",
                  "desc": "Dano e velocidade da órbita aumentam ainda mais."
                }
              },
              "guard": {
                "name": "Cobertura de Asas",
                "ref": "Salmos 91:4",
                "desc": "Os anjos também interceptam projéteis inimigos.",
                "node": {
                  "name": "Abrigo do Altíssimo",
                  "ref": "Salmos 91:1",
                  "desc": "A interceptação de projéteis fica mais eficaz."
                }
              }
            }
          },
          "dove": {
            "paths": {
              "flock": {
                "name": "Revoada do Espírito",
                "ref": "Mateus 3:16",
                "desc": "Mais uma pomba é lançada a cada disparo.",
                "node": {
                  "name": "Céu Aberto",
                  "ref": "Mateus 3:16",
                  "desc": "Duas pombas adicionais acompanham cada disparo."
                }
              },
              "piercing": {
                "name": "Asas Perfurantes",
                "ref": "Isaías 40:31",
                "desc": "As pombas atravessam inimigos e causam um pouco mais de dano.",
                "node": {
                  "name": "Voo Majestoso",
                  "ref": "Isaías 40:31",
                  "desc": "As pombas atravessam mais inimigos e ganham dano."
                }
              },
              "mercy": {
                "name": "Pomba da Misericórdia",
                "ref": "Lucas 3:22",
                "desc": "Os acertos das pombas podem restaurar 10 pontos de Salvação, com intervalo entre curas.",
                "node": {
                  "name": "Consolo do Espírito",
                  "ref": "2 Coríntios 1:3-4",
                  "desc": "A cura pode ocorrer mais frequentemente."
                }
              }
            }
          },
          "trumpet": {
            "paths": {
              "rampart": {
                "name": "Muralhas de Jericó",
                "ref": "Josué 6:20",
                "desc": "A onda da Trombeta alcança uma distância maior e empurra com mais força.",
                "node": {
                  "name": "Queda das Muralhas",
                  "ref": "Josué 6:20",
                  "desc": "A onda se amplia e o empurrão fica ainda mais forte."
                }
              },
              "echo": {
                "name": "Segundo Toque",
                "ref": "Josué 6:16",
                "desc": "Uma segunda onda sonora segue a primeira com dano reduzido.",
                "node": {
                  "name": "Sétima Trombeta",
                  "ref": "Apocalipse 11:15",
                  "desc": "A segunda onda fica mais poderosa."
                }
              },
              "condemnation": {
                "name": "Grande Clamor",
                "ref": "Salmos 47:5",
                "desc": "A onda causa dano adicional aos chefes.",
                "node": {
                  "name": "Voz que Abala",
                  "ref": "Salmos 29:4",
                  "desc": "O dano contra chefes aumenta ainda mais."
                }
              }
            }
          },
          "fire": {
            "paths": {
              "ember": {
                "name": "Brasa Viva",
                "ref": "Levítico 6:13",
                "desc": "As chamas deixam os inimigos queimando e causam dano contínuo.",
                "node": {
                  "name": "Chama Perpétua",
                  "ref": "Levítico 6:13",
                  "desc": "A queimadura dura mais e causa mais dano."
                }
              },
              "wildfire": {
                "name": "Incêndio Santo",
                "ref": "Atos 2:3",
                "desc": "Inimigos queimando explodem em uma pequena área quando derrotados.",
                "node": {
                  "name": "Fogo que se Espalha",
                  "ref": "Atos 2:3",
                  "desc": "As explosões ficam maiores e mais fortes."
                }
              },
              "pentecost": {
                "name": "Chamas de Pentecostes",
                "ref": "Atos 2:1-4",
                "desc": "Mais chamas caem por ataque e cada chama cobre uma área maior.",
                "node": {
                  "name": "Línguas de Fogo",
                  "ref": "Atos 2:3",
                  "desc": "Aumenta novamente a quantidade e a área das chamas."
                }
              }
            }
          },
          "jawbone": {
            "paths": {
              "impact": {
                "name": "Força de Sansão",
                "ref": "Juízes 15:15",
                "desc": "Os golpes da queixada empurram os inimigos muito mais longe.",
                "node": {
                  "name": "Força Renovada",
                  "ref": "Juízes 16:28",
                  "desc": "O empurrão dos golpes fica ainda mais forte."
                }
              },
              "quake": {
                "name": "Tremor do Juiz",
                "ref": "Juízes 15:15",
                "desc": "Cada golpe provoca uma pequena onda de impacto ao redor do herói.",
                "node": {
                  "name": "Terremoto de Sansão",
                  "ref": "Juízes 16:30",
                  "desc": "A onda aumenta de tamanho e de dano."
                }
              },
              "steadfast": {
                "name": "Coragem Inabalável",
                "ref": "Juízes 14:6",
                "desc": "O herói ganha uma pequena chance adicional de bloquear golpes.",
                "node": {
                  "name": "Leão de Judá",
                  "ref": "Juízes 14:6",
                  "desc": "A chance adicional de bloqueio aumenta."
                }
              }
            }
          },
          "scepter": {
            "paths": {
              "chain": {
                "name": "Cadeia de Luz",
                "ref": "Ester 5:2",
                "desc": "Cada raio pode saltar para inimigos próximos ao alvo atingido.",
                "node": {
                  "name": "Corrente de Coragem",
                  "ref": "Ester 5:2",
                  "desc": "O raio alcança mais inimigos e causa mais dano nos saltos."
                }
              },
              "storm": {
                "name": "Tempestade de Coragem",
                "ref": "Ester 4:14",
                "desc": "O Cetro lança mais raios e ataca com maior frequência.",
                "node": {
                  "name": "Céus em Tempestade",
                  "ref": "Ester 4:14",
                  "desc": "A tempestade se intensifica com mais raios e recarga menor."
                }
              },
              "judgment": {
                "name": "Raio do Juízo",
                "ref": "Salmos 97:4",
                "desc": "Os raios atingem uma área maior e ferem chefes com mais força.",
                "node": {
                  "name": "Relâmpago Poderoso",
                  "ref": "Salmos 97:4",
                  "desc": "A área e o dano contra chefes aumentam novamente."
                }
              }
            }
          },
          "staff": {
            "paths": {
              "tide": {
                "name": "Maré Crescente",
                "ref": "Êxodo 14:21",
                "desc": "A muralha fica mais larga e avança mais depressa.",
                "node": {
                  "name": "Muralha de Águas",
                  "ref": "Êxodo 15:8",
                  "desc": "A muralha cresce ainda mais e a recarga diminui."
                }
              },
              "return": {
                "name": "Retorno das Águas",
                "ref": "Êxodo 14:27",
                "desc": "Ao fim do caminho, a muralha volta e fere os demônios de novo.",
                "node": {
                  "name": "Mar que Engole",
                  "ref": "Êxodo 14:28",
                  "desc": "A onda de volta fica muito mais forte."
                }
              },
              "corridor": {
                "name": "Caminho Seco",
                "ref": "Êxodo 14:22",
                "desc": "Os demônios atingidos ficam lentos por alguns segundos.",
                "node": {
                  "name": "Terra Firme",
                  "ref": "Êxodo 14:29",
                  "desc": "A lentidão dura mais e é mais intensa."
                }
              }
            }
          },
          "axe": {
            "paths": {
              "twin": {
                "name": "Machado Gêmeo",
                "ref": "2 Reis 6:5",
                "desc": "Mais um machado é lançado a cada ataque.",
                "node": {
                  "name": "Ferro Dobrado",
                  "ref": "2 Reis 6:6",
                  "desc": "Dois machados adicionais acompanham o lançamento."
                }
              },
              "heavy": {
                "name": "Ferro Pesado",
                "ref": "2 Reis 6:5",
                "desc": "O machado causa mais dano e empurra com força.",
                "node": {
                  "name": "Cabeça de Ferro",
                  "ref": "2 Reis 6:6",
                  "desc": "O dano e o empurrão aumentam ainda mais."
                }
              },
              "floating": {
                "name": "Ferro que Flutua",
                "ref": "2 Reis 6:6",
                "desc": "O machado paira no fim do alcance, ferindo quem passar, antes de voltar.",
                "node": {
                  "name": "Ferro Suspenso",
                  "ref": "2 Reis 6:7",
                  "desc": "O machado paira por mais tempo."
                }
              }
            }
          },
          "jars": {
            "paths": {
              "torch": {
                "name": "Tocha Ardente",
                "ref": "Juízes 7:20",
                "desc": "A luz dos jarros queima os demônios que estão dentro dela.",
                "node": {
                  "name": "Fogo de Gideão",
                  "ref": "Juízes 7:20",
                  "desc": "A queimadura dura mais e fere mais."
                }
              },
              "shatter": {
                "name": "Jarros Quebrados",
                "ref": "Juízes 7:19",
                "desc": "Ao cair, cada jarro se parte e deixa pequenas luzes ao redor.",
                "node": {
                  "name": "Estilhaços de Luz",
                  "ref": "Juízes 7:19",
                  "desc": "Surgem mais luzes e elas ficam maiores."
                }
              },
              "mark": {
                "name": "Grito de Guerra",
                "ref": "Juízes 7:20",
                "desc": "Demônios dentro da luz sofrem mais dano de todas as fontes.",
                "node": {
                  "name": "Espada do Senhor",
                  "ref": "Juízes 7:20",
                  "desc": "O dano extra sofrido aumenta."
                }
              }
            }
          },
          "firewall": {
            "paths": {
              "burn": {
                "name": "Fogo Consumidor",
                "ref": "Deuteronômio 4:24",
                "desc": "Os demônios atingidos pelo muro continuam queimando por alguns segundos.",
                "node": {
                  "name": "Chama Devoradora",
                  "ref": "Hebreus 12:29",
                  "desc": "A queimadura dura mais e causa mais dano."
                }
              },
              "wheel": {
                "name": "Rodas de Fogo",
                "ref": "Ezequiel 1:16",
                "desc": "Um anel de fogo adicional se expande logo depois do primeiro.",
                "node": {
                  "name": "Roda dentro da Roda",
                  "ref": "Ezequiel 1:16",
                  "desc": "Mais um anel de fogo se junta aos outros."
                }
              },
              "rampart": {
                "name": "Cidade Forte",
                "ref": "Isaías 26:1",
                "desc": "O muro alcança uma área maior e empurra os demônios para longe.",
                "node": {
                  "name": "Antemuro",
                  "ref": "Isaías 26:1",
                  "desc": "O alcance cresce ainda mais e o empurrão fica mais forte."
                }
              }
            }
          },
          "net": {
            "paths": {
              "haul": {
                "name": "Rede Cheia",
                "ref": "João 21:11",
                "desc": "Demônios derrotados enquanto presos soltam Fé extra.",
                "node": {
                  "name": "Pesca Abundante",
                  "ref": "Lucas 5:6",
                  "desc": "Mais Fé extra e maior chance de moedas."
                }
              },
              "tight": {
                "name": "Malha Apertada",
                "ref": "João 21:6",
                "desc": "A rede fere continuamente quem está preso.",
                "node": {
                  "name": "Fios Inquebráveis",
                  "ref": "João 21:11",
                  "desc": "O dano contínuo aumenta e a prisão dura mais."
                }
              },
              "cast": {
                "name": "Lançar à Direita",
                "ref": "João 21:6",
                "desc": "Lança uma segunda rede sobre outro grupo de demônios.",
                "node": {
                  "name": "Dois Barcos",
                  "ref": "Lucas 5:7",
                  "desc": "Uma terceira rede e raio maior."
                }
              }
            }
          },
          "menorah": {
            "paths": {
              "radiance": {
                "name": "Resplendor",
                "ref": "Isaías 60:1",
                "desc": "Os orbes alcançam mais longe e ficam maiores.",
                "node": {
                  "name": "Glória Revelada",
                  "ref": "Isaías 60:2",
                  "desc": "Ainda mais alcance e tamanho."
                }
              },
              "burn": {
                "name": "Chama Perene",
                "ref": "Êxodo 27:20",
                "desc": "Os orbes incendeiam os demônios.",
                "node": {
                  "name": "Óleo Puro",
                  "ref": "Êxodo 27:20",
                  "desc": "A queimadura dura mais e fere mais."
                }
              },
              "revolve": {
                "name": "Luz Contrária",
                "ref": "Salmos 119:105",
                "desc": "Metade dos orbes gira no sentido oposto, formando uma teia de luz.",
                "node": {
                  "name": "Lâmpada para os Pés",
                  "ref": "Salmos 119:105",
                  "desc": "A rotação fica mais rápida."
                }
              }
            }
          },
          "raven": {
            "paths": {
              "murder": {
                "name": "Bando de Querite",
                "ref": "1 Reis 17:4",
                "desc": "Mais um corvo é enviado a cada revoada.",
                "node": {
                  "name": "Nuvem Negra",
                  "ref": "1 Reis 17:4",
                  "desc": "Dois corvos adicionais e o bando causa mais dano."
                }
              },
              "bread": {
                "name": "Pão do Corvo",
                "ref": "1 Reis 17:6",
                "desc": "O pão trazido pelos corvos restaura mais Salvação, com entregas mais frequentes.",
                "node": {
                  "name": "Mesa no Deserto",
                  "ref": "1 Reis 17:6",
                  "desc": "O pão cura ainda mais e cada entrega também concede Fé."
                }
              },
              "mark": {
                "name": "Presa Marcada",
                "ref": "Jó 38:41",
                "desc": "O primeiro demônio ferido pelo corvo fica marcado e sofre mais dano de todas as fontes por alguns segundos.",
                "node": {
                  "name": "Sentença do Corvo",
                  "ref": "Jó 38:41",
                  "desc": "A marca dura mais e aumenta bem mais o dano recebido."
                }
              }
            }
          },
          "covenant_bow": {
            "paths": {
              "aim": {
                "name": "Mira de Jonatas",
                "ref": "1 Samuel 20:20",
                "desc": "Aumenta a velocidade e o dano das flechas do Arco da Aliança.",
                "node": {
                  "name": "Olhos do Arqueiro",
                  "ref": "1 Samuel 20:20",
                  "desc": "Flechas ainda mais velozes e poderosas."
                }
              },
              "pierce": {
                "name": "Ponta da Aliança",
                "ref": "1 Samuel 20:36",
                "desc": "As flechas atravessam mais demônios sem perder o rumo.",
                "node": {
                  "name": "Flecha Imparável",
                  "ref": "1 Samuel 20:36",
                  "desc": "Aumenta ainda mais a quantidade de inimigos atravessados."
                }
              },
              "volley": {
                "name": "Aljava Renovada",
                "ref": "1 Samuel 20:40",
                "desc": "Dispara uma flecha adicional em cada salva, com pequena penalidade na recarga.",
                "node": {
                  "name": "Aljava da Promessa",
                  "ref": "1 Samuel 20:40",
                  "desc": "Dispara duas flechas adicionais e reduz a recarga da salva."
                }
              }
            }
          },
          "whip": {
            "paths": {
              "zeal": {
                "name": "Zelo da Tua Casa",
                "ref": "João 2:17",
                "desc": "A Expulsão acontece na 2ª chibatada, em vez da 3ª.",
                "node": {
                  "name": "Zelo Consumidor",
                  "ref": "Salmos 69:9",
                  "desc": "A Expulsão causa muito mais dano."
                }
              },
              "tables": {
                "name": "Mesas Viradas",
                "ref": "João 2:15",
                "desc": "A Expulsão libera um abalo em volta do demônio e pode espalhar moedas.",
                "node": {
                  "name": "Moedas Espalhadas",
                  "ref": "João 2:15",
                  "desc": "O abalo fica maior e as moedas aparecem com mais frequência."
                }
              },
              "cords": {
                "name": "Cordas Trançadas",
                "ref": "João 2:15",
                "desc": "Uma chibatada adicional e mais alcance.",
                "node": {
                  "name": "Cordas Reforçadas",
                  "ref": "João 2:15",
                  "desc": "Mais uma chibatada e ainda mais alcance."
                }
              }
            }
          },
          "hellfire": {
            "paths": {
              "fetters": {
                "name": "Grilhões Ardentes",
                "ref": "2 Pedro 2:4",
                "desc": "As correntes prendem de verdade: o demônio fica imobilizado por mais tempo.",
                "node": {
                  "name": "Algemas Eternas",
                  "ref": "Judas 1:6",
                  "desc": "A prisão dura ainda mais e as correntes queimam mais forte enquanto prendem."
                }
              },
              "inferno": {
                "name": "Elos Explosivos",
                "ref": "Apocalipse 20:10",
                "desc": "Quando a corrente se solta, o demônio explode em chamas e fere os vizinhos.",
                "node": {
                  "name": "Cadeia em Brasa",
                  "ref": "Apocalipse 19:20",
                  "desc": "A explosão fica maior e muito mais forte."
                }
              },
              "legion": {
                "name": "Cadeia sem Fim",
                "ref": "Marcos 5:3-4",
                "desc": "A corrente salta para outro demônio próximo, com +1 corrente e mais alcance.",
                "node": {
                  "name": "Legião Acorrentada",
                  "ref": "Marcos 5:9",
                  "desc": "Salta mais uma vez, com mais uma corrente e ainda mais alcance."
                }
              }
            }
          },
          "isaiah_scroll": {
            "paths": {
              "understand": {
                "name": "Entendes o que Lês?",
                "ref": "Atos 8:30",
                "desc": "O pergaminho atravessa mais 2 demônios e ganha +25% de dano a cada demônio atravessado.",
                "node": {
                  "name": "Alguém que me Ensine",
                  "ref": "Atos 8:31",
                  "desc": "Atravessa mais 4 demônios e ganha +40% de dano a cada demônio atravessado."
                }
              },
              "wind": {
                "name": "Folhas ao Vento",
                "ref": "Isaías 55:10-11",
                "desc": "As folhas deixadas no caminho ferem os demônios que as tocarem.",
                "node": {
                  "name": "A Palavra Não Volta Vazia",
                  "ref": "Isaías 55:11",
                  "desc": "As folhas duram mais, ficam maiores e causam mais dano."
                }
              },
              "road": {
                "name": "Estrada de Gaza",
                "ref": "Atos 8:26",
                "desc": "Dispara um pergaminho adicional em cada salva, com pequena penalidade na recarga.",
                "node": {
                  "name": "Carro no Deserto",
                  "ref": "Atos 8:28",
                  "desc": "Dispara dois pergaminhos adicionais e reduz a recarga da salva."
                }
              }
            }
          }
        },
        "passive": {
          "helmet": {
            "paths": {
              "crown": {
                "name": "Coroa da Salvação",
                "ref": "Efésios 6:17",
                "desc": "Aumenta ainda mais a Salvação máxima.",
                "node": {
                  "name": "Coroa Incorruptível",
                  "ref": "1 Coríntios 9:25",
                  "desc": "Concede mais Salvação máxima."
                }
              },
              "mercy": {
                "name": "Misericórdia Diária",
                "ref": "Lamentações 3:22-23",
                "desc": "Concede regeneração lenta de Salvação mesmo sem Esperança.",
                "node": {
                  "name": "Renovo da Manhã",
                  "ref": "Lamentações 3:22-23",
                  "desc": "A Salvação se regenera mais rapidamente."
                }
              },
              "steadfast": {
                "name": "Elmo Firme",
                "ref": "Efésios 6:17",
                "desc": "Aumenta discretamente a chance de bloquear um golpe.",
                "node": {
                  "name": "Capacete da Vitória",
                  "ref": "Efésios 6:17",
                  "desc": "A chance de bloqueio aumenta novamente."
                }
              }
            }
          },
          "belt": {
            "paths": {
              "righteousness": {
                "name": "Cinto da Justiça",
                "ref": "Efésios 6:14",
                "desc": "Aumenta o dano causado por todas as armas.",
                "node": {
                  "name": "Justiça Abundante",
                  "ref": "Efésios 6:14",
                  "desc": "Aumenta novamente o dano de todas as armas."
                }
              },
              "truth": {
                "name": "Verdade que Liberta",
                "ref": "João 8:32",
                "desc": "Aumenta a Fé recebida ao derrotar inimigos.",
                "node": {
                  "name": "Plena Verdade",
                  "ref": "João 8:32",
                  "desc": "A Fé recebida aumenta novamente."
                }
              },
              "warrior": {
                "name": "Prontidão de Guerra",
                "ref": "Efésios 6:14",
                "desc": "Causa dano adicional enquanto o herói está em movimento.",
                "node": {
                  "name": "Firmes na Batalha",
                  "ref": "Efésios 6:14",
                  "desc": "O bônus de dano em movimento aumenta."
                }
              }
            }
          },
          "breast": {
            "paths": {
              "fortitude": {
                "name": "Couraça Inabalável",
                "ref": "Efésios 6:14",
                "desc": "Aumenta a chance de bloquear golpes recebidos.",
                "node": {
                  "name": "Armadura da Justiça",
                  "ref": "Efésios 6:14",
                  "desc": "A chance adicional de bloqueio aumenta."
                }
              },
              "thorns": {
                "name": "Couraça de Espinhos",
                "ref": "Efésios 6:14",
                "desc": "Devolve dano aos inimigos próximos quando o herói é ferido.",
                "node": {
                  "name": "Retaliação Santa",
                  "ref": "Romanos 12:19",
                  "desc": "A retaliação fere mais inimigos e causa mais dano."
                }
              },
              "refuge": {
                "name": "Refúgio da Justiça",
                "ref": "Salmos 91:2",
                "desc": "Reduz um pouco o dano recebido, sem permitir que um golpe cause dano zero.",
                "node": {
                  "name": "Fortaleza Justa",
                  "ref": "Salmos 91:2",
                  "desc": "A redução de dano aumenta."
                }
              }
            }
          },
          "boots": {
            "paths": {
              "swiftness": {
                "name": "Pés Ligeiros",
                "ref": "Salmos 18:33",
                "desc": "Aumenta mais a velocidade de movimento.",
                "node": {
                  "name": "Como o Cervo",
                  "ref": "Salmos 18:33",
                  "desc": "A velocidade de movimento aumenta novamente."
                }
              },
              "pilgrimage": {
                "name": "Passos do Peregrino",
                "ref": "Salmos 119:105",
                "desc": "Aumenta o alcance de coleta de Fé e moedas.",
                "node": {
                  "name": "Caminho Iluminado",
                  "ref": "Salmos 119:105",
                  "desc": "A coleta alcança ainda mais longe."
                }
              },
              "momentum": {
                "name": "Ímpeto da Paz",
                "ref": "Efésios 6:15",
                "desc": "Causa dano adicional enquanto o herói está em movimento.",
                "node": {
                  "name": "Passos de Vitória",
                  "ref": "Efésios 6:15",
                  "desc": "O bônus de dano em movimento aumenta."
                }
              }
            }
          },
          "grace": {
            "paths": {
              "gatherer": {
                "name": "Ímã da Graça",
                "ref": "Efésios 2:8",
                "desc": "Aumenta muito o alcance para coletar Fé e moedas.",
                "node": {
                  "name": "Colheita Distante",
                  "ref": "Efésios 2:8",
                  "desc": "O alcance de coleta aumenta novamente."
                }
              },
              "harvest": {
                "name": "Colheita de Fé",
                "ref": "Gálatas 6:9",
                "desc": "Cristais concedem mais experiência de Fé.",
                "node": {
                  "name": "Colheita Abundante",
                  "ref": "Gálatas 6:9",
                  "desc": "A experiência recebida aumenta novamente."
                }
              },
              "abundance": {
                "name": "Graça Abundante",
                "ref": "2 Coríntios 9:8",
                "desc": "Melhora moderadamente a coleta e o ganho de Fé ao mesmo tempo.",
                "node": {
                  "name": "Graça sobre Graça",
                  "ref": "João 1:16",
                  "desc": "A coleta e o ganho de Fé aumentam novamente."
                }
              }
            }
          },
          "hope": {
            "paths": {
              "restoration": {
                "name": "Fonte de Esperança",
                "ref": "Romanos 15:13",
                "desc": "A Salvação se regenera com maior frequência.",
                "node": {
                  "name": "Rios de Vida",
                  "ref": "João 7:38",
                  "desc": "A regeneração fica ainda mais frequente."
                }
              },
              "endurance": {
                "name": "Perseverança",
                "ref": "Romanos 5:3-4",
                "desc": "Aumenta a Salvação máxima.",
                "node": {
                  "name": "Corredor Persistente",
                  "ref": "Hebreus 12:1",
                  "desc": "Aumenta novamente a Salvação máxima."
                }
              },
              "shielding": {
                "name": "Esperança Guardada",
                "ref": "Salmos 33:20",
                "desc": "Cada pulso de regeneração também concede um instante de proteção.",
                "node": {
                  "name": "Âncora da Alma",
                  "ref": "Hebreus 6:19",
                  "desc": "A proteção dura um pouco mais."
                }
              }
            }
          },
          "wisdom": {
            "paths": {
              "insight": {
                "name": "Olhos da Sabedoria",
                "ref": "Tiago 1:5",
                "desc": "Aumenta a experiência de Fé recebida.",
                "node": {
                  "name": "Sabedoria do Alto",
                  "ref": "Tiago 3:17",
                  "desc": "A experiência de Fé aumenta novamente."
                }
              },
              "discernment": {
                "name": "Discernimento",
                "ref": "Filipenses 1:9-10",
                "desc": "Aumenta um pouco o dano de todas as armas.",
                "node": {
                  "name": "Conhecimento Pleno",
                  "ref": "Filipenses 1:9-10",
                  "desc": "O bônus de dano aumenta."
                }
              },
              "illumination": {
                "name": "Luz no Entendimento",
                "ref": "Salmos 119:130",
                "desc": "Recupera 10 pontos de Salvação sempre que uma escolha de nível é concluída.",
                "node": {
                  "name": "Lâmpada para os Pés",
                  "ref": "Salmos 119:105",
                  "desc": "A recuperação ao subir de nível passa a ser de 2 pontos."
                }
              }
            }
          },
          "fasting": {
            "paths": {
              "devotion": {
                "name": "Jejum Consagrado",
                "ref": "Mateus 6:17-18",
                "desc": "Reduz a recarga de todas as armas.",
                "node": {
                  "name": "Disciplina Espiritual",
                  "ref": "1 Coríntios 9:27",
                  "desc": "A recarga diminui ainda mais."
                }
              },
              "discipline": {
                "name": "Domínio Próprio",
                "ref": "Gálatas 5:22-23",
                "desc": "Aumenta a velocidade dos projéteis e das armas que os lançam.",
                "node": {
                  "name": "Perseverança Plena",
                  "ref": "Gálatas 5:22-23",
                  "desc": "Os projéteis ficam ainda mais rápidos."
                }
              },
              "stillness": {
                "name": "Silêncio e Oração",
                "ref": "Marcos 1:35",
                "desc": "Aumenta ligeiramente a chance de acerto crítico.",
                "node": {
                  "name": "Vigília Profunda",
                  "ref": "Marcos 1:35",
                  "desc": "A chance de crítico aumenta novamente."
                }
              }
            }
          },
          "watch": {
            "paths": {
              "sentinel": {
                "name": "Atalaia Vigilante",
                "ref": "Ezequiel 33:7",
                "desc": "Aumenta o alcance de ataque das armas.",
                "node": {
                  "name": "Sentinela da Alvorada",
                  "ref": "Ezequiel 33:7",
                  "desc": "O alcance de ataque aumenta novamente."
                }
              },
              "precision": {
                "name": "Olhar Preciso",
                "ref": "Provérbios 4:25",
                "desc": "Aumenta o dano causado pelas armas.",
                "node": {
                  "name": "Olhos Firmes",
                  "ref": "Provérbios 4:25",
                  "desc": "O dano das armas aumenta novamente."
                }
              },
              "vigilance": {
                "name": "Vigília Atenta",
                "ref": "1 Pedro 5:8",
                "desc": "Reduz moderadamente a recarga das armas.",
                "node": {
                  "name": "Vigília Constante",
                  "ref": "1 Pedro 5:8",
                  "desc": "A recarga diminui novamente."
                }
              }
            }
          },
          "eagle": {
            "paths": {
              "wings": {
                "name": "Asas Renovadas",
                "ref": "Isaías 40:31",
                "desc": "Aumenta a velocidade do herói.",
                "node": {
                  "name": "Subida às Alturas",
                  "ref": "Isaías 40:31",
                  "desc": "A velocidade aumenta novamente."
                }
              },
              "soar": {
                "name": "Voo do Atalaia",
                "ref": "Isaías 40:31",
                "desc": "Os projéteis e os ataques ficam mais rápidos.",
                "node": {
                  "name": "Além das Nuvens",
                  "ref": "Isaías 40:31",
                  "desc": "A velocidade dos ataques aumenta novamente."
                }
              },
              "dive": {
                "name": "Mergulho da Águia",
                "ref": "Deuteronômio 32:11",
                "desc": "Causa dano adicional enquanto o herói se movimenta.",
                "node": {
                  "name": "Asas Poderosas",
                  "ref": "Deuteronômio 32:11",
                  "desc": "O bônus de dano em movimento aumenta."
                }
              }
            }
          },
          "fervor": {
            "paths": {
              "zeal": {
                "name": "Zelo Ardente",
                "ref": "Romanos 12:11",
                "desc": "Reduz a recarga das armas.",
                "node": {
                  "name": "Nunca Faltará Zelo",
                  "ref": "Romanos 12:11",
                  "desc": "A recarga diminui ainda mais."
                }
              },
              "flame": {
                "name": "Chama Interior",
                "ref": "2 Timóteo 1:6",
                "desc": "Aumenta o dano causado pelas armas.",
                "node": {
                  "name": "Aviva o Dom",
                  "ref": "2 Timóteo 1:6",
                  "desc": "O dano aumenta novamente."
                }
              },
              "momentum": {
                "name": "Avanço Fervoroso",
                "ref": "Filipenses 3:14",
                "desc": "Aumenta a velocidade dos projéteis.",
                "node": {
                  "name": "Prêmio da Vocação",
                  "ref": "Filipenses 3:14",
                  "desc": "Os projéteis ficam ainda mais rápidos."
                }
              }
            }
          }
        },
        "active": {
          "judgment": {
            "paths": {
              "echo": {
                "name": "Eco do Juízo",
                "ref": "Salmos 96:13",
                "desc": "Juízo Divino libera uma segunda onda sagrada com dano reduzido.",
                "node": {
                  "name": "Três Trombetas",
                  "ref": "Apocalipse 8:6",
                  "desc": "A segunda onda fica muito mais forte."
                }
              },
              "bossbane": {
                "name": "Sentença contra os Gigantes",
                "ref": "Salmos 96:13",
                "desc": "Juízo Divino causa muito mais dano aos chefes.",
                "node": {
                  "name": "Justo Juiz",
                  "ref": "Salmos 9:8",
                  "desc": "O bônus de dano contra chefes aumenta."
                }
              },
              "cleansing": {
                "name": "Purificação",
                "ref": "Salmos 51:10",
                "desc": "Ao ativar Juízo Divino, todos os projéteis inimigos em voo são dissipados.",
                "node": {
                  "name": "Luz que Dissipa as Trevas",
                  "ref": "João 1:5",
                  "desc": "A purificação também emite uma pequena onda extra."
                }
              }
            }
          },
          "refuge": {
            "paths": {
              "fortress": {
                "name": "Fortaleza do Altíssimo",
                "ref": "Salmos 91:1-2",
                "desc": "Refúgio do Altíssimo mantém a invencibilidade por mais tempo.",
                "node": {
                  "name": "Torre Forte",
                  "ref": "Provérbios 18:10",
                  "desc": "A duração da proteção aumenta novamente."
                }
              },
              "purge": {
                "name": "Escudo Purificador",
                "ref": "Salmos 91:4",
                "desc": "Ativar o Refúgio remove os projéteis inimigos e empurra os demônios próximos.",
                "node": {
                  "name": "Abrigo Seguro",
                  "ref": "Salmos 91:4",
                  "desc": "O empurrão atinge uma área maior."
                }
              },
              "swift": {
                "name": "Passos do Altíssimo",
                "ref": "Salmos 18:33",
                "desc": "O herói ganha velocidade temporária ao ativar o Refúgio.",
                "node": {
                  "name": "Caminho Desimpedido",
                  "ref": "Salmos 18:33",
                  "desc": "O impulso de velocidade dura mais."
                }
              }
            }
          },
          "shepherd": {
            "paths": {
              "overflow": {
                "name": "Cálice Transbordante",
                "ref": "Salmos 23:5",
                "desc": "Bênção do Pastor recupera mais Salvação.",
                "node": {
                  "name": "Bondade e Misericórdia",
                  "ref": "Salmos 23:6",
                  "desc": "A cura aumenta novamente."
                }
              },
              "restoration": {
                "name": "Renovo do Pastor",
                "ref": "Salmos 23:3",
                "desc": "Após a cura, o herói regenera Salvação por alguns segundos.",
                "node": {
                  "name": "Verdes Pastagens",
                  "ref": "Salmos 23:2-3",
                  "desc": "A regeneração dura mais."
                }
              },
              "ward": {
                "name": "Cajado Protetor",
                "ref": "Salmos 23:4",
                "desc": "Bênção do Pastor também concede um breve escudo de proteção.",
                "node": {
                  "name": "Consolo do Vale",
                  "ref": "Salmos 23:4",
                  "desc": "O escudo protetor dura mais."
                }
              }
            }
          },
          "sunstop": {
            "paths": {
              "longday": {
                "name": "Dia Prolongado",
                "ref": "Josué 10:13",
                "desc": "O sol não se apressou a pôr-se: a invulnerabilidade dura mais.",
                "node": {
                  "name": "Quase um Dia Inteiro",
                  "ref": "Josué 10:13",
                  "desc": "A duração aumenta novamente."
                }
              },
              "hail": {
                "name": "Pedras do Céu",
                "ref": "Josué 10:11",
                "desc": "Ao ativar, pedras caem do céu e ferem os demônios próximos.",
                "node": {
                  "name": "Chuva de Bete-Horom",
                  "ref": "Josué 10:11",
                  "desc": "O dano e o alcance aumentam."
                }
              },
              "fought": {
                "name": "O Senhor Pelejava",
                "ref": "Josué 10:14",
                "desc": "Ao fim do efeito, o herói recupera Salvação.",
                "node": {
                  "name": "Nunca Houve Dia Assim",
                  "ref": "Josué 10:14",
                  "desc": "A cura aumenta."
                }
              }
            }
          },
          "handsbattle": {
            "paths": {
              "fingers": {
                "name": "Dedos para a Peleja",
                "ref": "Salmos 144:1",
                "desc": "A bênção dura mais.",
                "node": {
                  "name": "Mãos Incansáveis",
                  "ref": "Êxodo 17:12",
                  "desc": "A duração aumenta novamente."
                }
              },
              "bronze": {
                "name": "Braços de Bronze",
                "ref": "Salmos 18:34",
                "desc": "Durante o efeito, o herói também causa mais dano.",
                "node": {
                  "name": "Cingido de Força",
                  "ref": "Salmos 18:39",
                  "desc": "O bônus de dano aumenta."
                }
              },
              "raised": {
                "name": "Mãos Erguidas",
                "ref": "Êxodo 17:11",
                "desc": "A velocidade de ataque ganha ainda mais.",
                "node": {
                  "name": "Aarão e Hur",
                  "ref": "Êxodo 17:12",
                  "desc": "O bônus de velocidade aumenta novamente."
                }
              }
            }
          }
        },
        "masteryTiers": {
          "labels": {
            "0": "Sobreviva 3:00",
            "1": "Sobreviva 6:00",
            "2": "Sobreviva 10:00"
          }
        },
        "supreme": {
          "sling": {
            "n": "Cinco Pedras Lisas",
            "ref": "1 Samuel 17:40",
            "d": "Mais pedras por disparo, que atravessam mais inimigos. A cada 5 s uma coroa de 12 pedras sai em todas as direções."
          },
          "sword": {
            "n": "Espada do Espírito",
            "ref": "Efésios 6:17",
            "d": "Lança 3 espadas de uma vez, cada uma contra um alvo, com mais dano e alcance."
          },
          "aura": {
            "n": "Santuário da Esperança",
            "ref": "Romanos 15:13",
            "d": "Aura maior e mais forte. Cura 10 de Salvação a cada 5 s com demônios dentro dela e emite ondas sagradas."
          },
          "shield": {
            "n": "Fortaleza da Fé",
            "ref": "Efésios 6:16",
            "d": "Mais um escudo e mais dano. Os projéteis inimigos que os tocam são devolvidos com força."
          },
          "dove": {
            "n": "Pomba da Aliança",
            "ref": "Gênesis 8:11",
            "d": "Mais duas pombas por disparo, que atravessam os demônios. A cada 6 s uma pomba da paz cura 10 de Salvação e empurra os inimigos."
          },
          "trumpet": {
            "n": "Sete Voltas de Jericó",
            "ref": "Josué 6:15",
            "d": "Cada toque se repete em sete ondas crescentes. A recarga fica um pouco maior."
          },
          "fire": {
            "n": "Fogo do Carmelo",
            "ref": "1 Reis 18:38",
            "d": "Mais chamas, maiores, que queimam por mais tempo e deixam brasas no chão."
          },
          "angels": {
            "n": "Exército Celestial",
            "ref": "2 Reis 6:17",
            "d": "Mais dois anjos, mais fortes. A cada 4,5 s os anjos disparam raios santos contra os demônios."
          },
          "jawbone": {
            "n": "Mil Filisteus",
            "ref": "Juízes 15:15",
            "d": "Golpe mais forte para os dois lados, com um tremor que empurra todos ao redor."
          },
          "scepter": {
            "n": "Cetro de Ouro",
            "ref": "Ester 5:2",
            "d": "Mais dois raios. Os raios encadeiam e paralisam os demônios atingidos."
          },
          "staff": {
            "n": "Mar Dividido",
            "ref": "Êxodo 14:21",
            "d": "Muralhas para a frente e para trás, mais largas, com uma segunda onda de retorno."
          },
          "axe": {
            "n": "Machado que Flutua",
            "ref": "2 Reis 6:6",
            "d": "Lança três machados em leque que pairam antes de voltar."
          },
          "jars": {
            "n": "Os Trezentos",
            "ref": "Juízes 7:16",
            "d": "Mais um jarro, luzes maiores e duradouras. Todos os demônios na luz sofrem mais dano."
          },
          "net": {
            "n": "Pescador de Homens",
            "ref": "Mateus 4:19",
            "d": "A rede puxa os demônios para o centro, prende por mais tempo e fere mais. Demônios presos soltam Fé extra."
          },
          "menorah": {
            "n": "Sete Lâmpadas",
            "ref": "Apocalipse 1:12",
            "d": "Sete orbes de luz, com mais alcance e mais força."
          },
          "firewall": {
            "n": "Coluna de Fogo",
            "ref": "Êxodo 13:21",
            "d": "O muro cresce, ganha um anel extra e queima os demônios que atravessa, com mais dano e lentidão."
          },
          "raven": {
            "n": "Corvos de Querite",
            "ref": "1 Reis 17:6",
            "d": "Mais dois corvos, mais fortes e que atravessam mais um inimigo. Cada pão cura 3 Salvação, com entregas mais frequentes, e a cada 7 s um Corvo Gigante caça a presa mais forte."
          },
          "covenant_bow": {
            "n": "Arco do Pacto Eterno",
            "ref": "1 Samuel 20:16-17",
            "d": "O Arco da Aliança causa mais dano e perfura mais inimigos. A Flecha de Sinal fica mais poderosa, criando por 5 s uma zona sagrada maior que concede +25% de crítico e +30% de alcance."
          },
          "whip": {
            "n": "Casa de Oração",
            "ref": "Mateus 21:13",
            "d": "O Chicote ganha uma chibatada, mais dano e mais alcance. A Expulsão acontece na 2ª chibatada e libera um abalo sagrado em volta do demônio."
          },
          "hellfire": {
            "n": "Prisão do Abismo",
            "ref": "Apocalipse 20:1-3",
            "d": "Mais uma corrente, mais dano e alcance. As correntes puxam com mais força, saltam uma vez a mais e explodem ao soltar o demônio."
          },
          "isaiah_scroll": {
            "n": "Pergaminho da Boa Nova",
            "ref": "Atos 8:35,39",
            "d": "O Pergaminho de Isaías causa mais dano e atravessa mais inimigos. Todo pergaminho passa a deixar folhas douradas que ferem os demônios no caminho, e o herói segue seu caminho cheio de alegria."
          }
        }
      },
      "profile": {
        "enemies": {
          "imp": "Diabrete",
          "bat": "Morcego Demoníaco",
          "shade": "Sombra",
          "brute": "Bruto",
          "bomber": "Demônio Explosivo",
          "wraith": "Espectro Demoníaco",
          "stalker": "Espreitador Sombrio",
          "fangbat": "Morcego Sanguinário",
          "hexer": "Bruxo das Trevas",
          "elite": "Demônio Poderoso",
          "scorp": "Escorpião de Sur",
          "umbra": "Sombra Rastejante",
          "plague_rat": "Rato da Praga",
          "gelido": "Espírito Gélido"
        },
        "bosses": {
          "legiao": "Legião",
          "belzebu": "Belzebu",
          "abadom": "Abadom",
          "leviata": "Leviatã",
          "dragao": "O Dragão"
        }
      },
      "versionNotes": {
        "title": "Notas da Versão",
        "lead": "Confira as novidades, melhorias e correções desta atualização do Fé Survivor.",
        "sections": {
          "0": {
            "tag": "Novidades · v0.72 · Internacionalização e melhorias",
            "items": {
              "0": "O jogo agora oferece suporte a 15 idiomas: português, inglês, espanhol (América Latina), francês, alemão, indonésio, italiano, japonês, coreano, neerlandês, romeno, russo, ucraniano, chinês simplificado e chinês tradicional (Taiwan).",
              "1": "Melhorias e correções na jogabilidade e na inteligência artificial dos inimigos.",
              "2": "Adicionado um banner nas Configurações para acessar a versão de navegador do jogo no itch.io."
            }
          },
          "1": {
            "tag": "Novidades · v0.71 · Lúcifer e a Vigília Eterna",
            "items": {
              "0": "Novo chefe final da Vigília Eterna: Lúcifer. Ao completar 30:00 de sobrevivência o confronto começa, com cena de entrada. A partida só termina vitoriosa se você derrotar as duas formas dele.",
              "1": "Primeira forma, Anjo de Luz: ataques de luz com aviso antes do dano e a habilidade Invocar Anjos de Luz (Serafim Falso). O cenário inteiro se transforma em um reino celestial.",
              "2": "Segunda forma, Anjo Caído: ao chegar a 50% da vida ele se transforma. Traz Fogo Infernal (áreas marcadas no chão), Invocar Espectros Demoníacos (Espectro do Abismo) e um cenário de trevas e brasas.",
              "3": "Ao vencer, uma figura luminosa vem ao seu encontro e o herói ascende ao céu. Toque na tela para acelerar a cena.",
              "4": "Novo herói desbloqueável: Lúcifer (derrote-o na Vigília Eterna). Poder heroico Queda e Redenção: abaixo de 50% de Salvação ele vira o Anjo Caído (+30% de dano, recarga 15% menor, sem regeneração) e o sprite muda na hora; acima de 70% volta a ser o Anjo de Luz, que regenera Salvação.",
              "5": "Nova arma inicial do Lúcifer: Fogo Infernal, correntes de ferro em chamas que prendem, puxam e queimam os demônios. Três caminhos de evolução (Grilhões Ardentes, Elos Explosivos e Cadeia sem Fim) e Evolução Suprema Prisão do Abismo, que exige a Unção Duradoura.",
              "6": "Nova conquista: A Queda do Adversário (150 moedas) e novo ícone de perfil de chefe do Lúcifer, na Loja.",
              "7": "Biblioteca: ficha do chefe Lúcifer com as duas formas e todos os ataques, história do herói e as novas criaturas (a aba Demônios agora se chama Inimigos).",
              "8": "Ajustes da Vigília Eterna: os chefes comuns deixam de aparecer nos últimos 75 s antes do confronto final, e durante a luta não surgem inimigos comuns, anéis nem elites. Se você morrer ou desistir, não há desbloqueio.",
              "9": "Correção: a troca de forma do herói Lúcifer agora muda o sprite durante a partida, e o Perfil passou a contar 51 conquistas."
            }
          },
          "2": {
            "tag": "Novidades · v0.70 · Evento de Natal",
            "items": {
              "0": "Evento A Estrela de Belém — Uma Jornada de Esperança, de 10/12/2026 a 07/01/2027.",
              "1": "Novo mundo temporário: Belém sob a Estrela, com colinas nevadas, vilarejo de pedra e o presépio.",
              "2": "3 missões do evento com 500 moedas de ouro no total.",
              "3": "12 skins natalinas, uma para cada herói (200 moedas cada). As skins compradas ficam para sempre.",
              "4": "Menus com fundos, neve e música de Natal durante o evento. Nada disso aparece durante a partida."
            }
          },
          "3": {
            "tag": "Heróis e personalização",
            "items": {
              "0": "Reformulação completa da HUD de seleção de heróis e dos elementos visuais de interface durante as partidas.",
              "1": "Adicionados ícones aos atributos exibidos na tela de seleção de heróis.",
              "2": "Adicionados ícones aos atributos apresentados no painel de status dos heróis durante as partidas.",
              "3": "Adicionada uma nova barra de vida abaixo dos pés dos heróis, facilitando o acompanhamento da Salvação durante o combate.",
              "4": "Na Biblioteca > Heróis, adicionados dois novos botões: História, para conhecer mais sobre cada personagem, e Aparências, para visualizar suas skins."
            }
          },
          "4": {
            "tag": "Armas e habilidades",
            "items": {
              "0": "Machado de Eliseu: reformulação completa da arma, com melhorias em seu funcionamento e novo ícone para suas cartas.",
              "1": "Anjos da Guarda: aprimorado o design visual dos anjos que orbitam o personagem.",
              "2": "Habilidade de cura de Davi: adicionadas animação e efeitos visuais de cura, tornando sua ativação mais perceptível."
            }
          },
          "5": {
            "tag": "Gameplay e combate",
            "items": {
              "0": "Adicionados indicadores em forma de seta para os itens especiais espalhados pelo mapa, incluindo Arca da Aliança, Pão, Fogo, Mana, Gelo do Céu e Escudo. Agora fica mais fácil localizar esses itens mesmo quando o jogador se afasta e eles saem da área visível da câmera.",
              "1": "Melhorada a apresentação visual dos limites da arena durante os combates contra chefes.",
              "2": "Adicionada a exibição da quantidade numérica de HP nas barras de vida dos chefes.",
              "3": "Adicionados efeitos de morte com partículas em sprites para os chefes, tornando suas derrotas mais impactantes.",
              "4": "Bruto: aprimorados os efeitos visuais e as animações de suas habilidades."
            }
          },
          "6": {
            "tag": "Ajustes e balanceamento",
            "items": {
              "0": "Moedas: aprimorado o comportamento das moedas deixadas pelos inimigos. Agora possuem tempo de permanência no mapa e desaparecem caso não sejam coletadas dentro desse período.",
              "1": "Demônio Poderoso: ajustado seu comportamento ao morrer. Agora não deixa mais itens especiais como recompensa."
            }
          },
          "7": {
            "tag": "Áudio",
            "items": {
              "0": "Adicionadas 2 novas músicas para os menus.",
              "1": "Adicionadas 2 novas músicas para as partidas.",
              "2": "Adicionadas 3 novas músicas para os combates contra chefes, aumentando a variedade sonora durante os confrontos."
            }
          },
          "8": {
            "tag": "Correções",
            "items": {
              "0": "Rankings: corrigido um problema que impedia a abertura correta do Google Play Games pela tela de classificações."
            }
          },
          "9": {
            "tag": "Performance e otimização",
            "items": {
              "0": "Realizada uma ampla melhoria na performance e na qualidade geral do jogo, com otimizações para proporcionar uma experiência mais fluida.",
              "1": "Removida completamente o registro interno de dados de runs, reduzindo o consumo de memória e contribuindo para melhorar o desempenho."
            }
          }
        }
      },
      "worlds": {
        "0": {
          "n": "Vale de Elá",
          "d": "O campo onde tudo começa."
        },
        "1": {
          "n": "Deserto de Sur",
          "d": "Inimigos 12% mais rápidos e 10% mais frequentes. +25% de moedas."
        },
        "2": {
          "n": "Vale da Sombra",
          "d": "Inimigos com 30% mais vida e 20% mais frequentes. +75% de moedas."
        },
        "3": {
          "n": "Belém sob a Estrela",
          "d": "Uma noite fria ilumina o caminho até Belém. Siga a estrela, atravesse as colinas cobertas de neve e resista às forças das trevas."
        }
      },
      "events": {
        "christmas2026": {
          "name": "A Estrela de Belém",
          "subtitle": "Uma Jornada de Esperança",
          "worldName": "Belém sob a Estrela",
          "quests": {
            "q1": {
              "name": "A Caminho de Belém",
              "desc": "Conclua uma partida no mundo Belém sob a Estrela."
            },
            "q2": {
              "name": "Vigília dos Pastores",
              "desc": "Derrote 3 chefes no mundo Belém, somando várias partidas."
            },
            "q3": {
              "name": "A Estrela nos Guia",
              "desc": "Vença uma partida do modo Amanhecer no mundo Belém."
            }
          },
          "boss": {
            "name": "Herodes",
            "sub": "O Rei Usurpador — Mateus 2:16",
            "ref": "Mateus 2:3"
          }
        }
      },
      "gameplay": {
        "endTips": {
          "0": "Desvie dos círculos laranja no chão: eles explodem logo depois.",
          "1": "As cartas que você ignora demoram a voltar. Escolha pensando na sua build.",
          "2": "O Pão da Vida cura, o Fogo do Céu limpa a tela e o Escudo Divino protege por 6 s.",
          "3": "Use a habilidade ativa antes de ser cercado, não depois.",
          "4": "Chefes derrotados deixam a Arca da Aliança, que oferece cartas mais raras.",
          "5": "Ficar parado deixa os demônios te cercarem. Mova-se sempre.",
          "6": "Com pouca Salvação, dons de defesa (Capacete, Couraça) valem muito.",
          "7": "Gaste moedas nos Tesouros do Reino: cada melhoria vale para todas as partidas.",
          "8": "Linhas vermelhas no chão são raios dos chefes. Saia da linha!",
          "9": "O Calçado da Paz ajuda a fugir dos chefes."
        }
      },
      "achievements": {
        "entries": {
          "k25": {
            "name": "Primeiros Passos",
            "desc": "Derrote 25 demônios em uma partida"
          },
          "k100": {
            "name": "Centurião",
            "desc": "Derrote 100 demônios em uma partida"
          },
          "k300": {
            "name": "Gideão",
            "desc": "Derrote 300 demônios em uma partida"
          },
          "k500": {
            "name": "Josué",
            "desc": "Derrote 500 demônios em uma partida"
          },
          "k1000": {
            "name": "Exército do Senhor",
            "desc": "Derrote 1000 demônios em uma partida"
          },
          "k2000": {
            "name": "Legião de Anjos",
            "desc": "Derrote 2000 demônios em uma partida"
          },
          "t1": {
            "name": "Perseverante",
            "desc": "Sobreviva até 1:00"
          },
          "t3": {
            "name": "Firme",
            "desc": "Sobreviva até 3:00"
          },
          "t5": {
            "name": "Resistente",
            "desc": "Sobreviva até 5:00"
          },
          "t8": {
            "name": "Hora Final",
            "desc": "Chegue à Hora Final (8:00)"
          },
          "t10": {
            "name": "Amanheceu!",
            "desc": "Resista até o amanhecer (10:00)"
          },
          "vig15": {
            "name": "Sentinela da Noite",
            "desc": "Sobreviva 15:00 na Vigília Eterna"
          },
          "vig20": {
            "name": "Vigia Incansável",
            "desc": "Sobreviva 20:00 na Vigília Eterna"
          },
          "lucifer": {
            "name": "A Queda do Adversário",
            "desc": "Derrote Lúcifer em suas duas formas na Vigília Eterna"
          },
          "b1": {
            "name": "Golias caiu!",
            "desc": "Derrote o primeiro chefe, Legião"
          },
          "b2": {
            "name": "Moscas Dispersas",
            "desc": "Derrote Belzebu"
          },
          "b3": {
            "name": "Anjo do Abismo",
            "desc": "Derrote Abadom"
          },
          "b4": {
            "name": "Leviatã Vencido",
            "desc": "Derrote Leviatã"
          },
          "b5": {
            "name": "Dragão Vencido",
            "desc": "Derrote O Dragão"
          },
          "l10": {
            "name": "Fé Crescente",
            "desc": "Chegue ao nível 10 em uma partida"
          },
          "l20": {
            "name": "Fé Inabalável",
            "desc": "Chegue ao nível 20 em uma partida"
          },
          "l30": {
            "name": "Fé que Move Montanhas",
            "desc": "Chegue ao nível 30 em uma partida"
          },
          "w4": {
            "name": "Arsenal da Fé",
            "desc": "Tenha 4 armas ao mesmo tempo"
          },
          "p4": {
            "name": "Armadura de Deus",
            "desc": "Tenha 4 dons ao mesmo tempo"
          },
          "a3": {
            "name": "Mestre das Habilidades",
            "desc": "Preencha todos os espaços de habilidades ativas (2 no Amanhecer, 3 na Vigília)"
          },
          "wmax": {
            "name": "Mestre das Armas",
            "desc": "Leve uma arma ao nível máximo"
          },
          "ark": {
            "name": "Arca da Aliança",
            "desc": "Abra sua primeira Arca da Aliança"
          },
          "tree": {
            "name": "Caminho Estreito",
            "desc": "Conclua a maestria de um caminho de evolução"
          },
          "evo1": {
            "name": "Transfigurado",
            "desc": "Desperte uma Evolução Suprema"
          },
          "h1": {
            "name": "Novo Companheiro",
            "desc": "Desbloqueie um herói"
          },
          "h3": {
            "name": "Grupo de Fé",
            "desc": "Desbloqueie 3 heróis"
          },
          "h5": {
            "name": "Todos os Heróis",
            "desc": "Desbloqueie os {n} heróis extras"
          },
          "whero3": {
            "name": "Vitória de Muitos",
            "desc": "Vença com 3 heróis diferentes"
          },
          "mast": {
            "name": "Maestria Plena",
            "desc": "Sobreviva 10:00 com 6 heróis diferentes"
          },
          "ww2": {
            "name": "Peregrino do Deserto",
            "desc": "Chegue a 3:00 no Deserto de Sur"
          },
          "ww3": {
            "name": "Luz no Vale",
            "desc": "Vença no Vale da Sombra"
          },
          "d1": {
            "name": "Desafio Aceito",
            "desc": "Complete um Desafio do Dia"
          },
          "d3": {
            "name": "Constância",
            "desc": "Complete o Desafio do Dia 3 dias seguidos"
          },
          "d7": {
            "name": "Semana de Fé",
            "desc": "Complete o Desafio do Dia 7 dias seguidos"
          },
          "c1": {
            "name": "Primeira Oferta",
            "desc": "Escolha sua primeira Runa do Reino"
          },
          "c10": {
            "name": "Pagando Voto",
            "desc": "Complete um ramo de Runas do Reino"
          },
          "c100": {
            "name": "Dizimista Fiel",
            "desc": "Acumule 10.000 moedas ao longo da jornada"
          },
          "c1000": {
            "name": "Tesouro no Céu",
            "desc": "Tenha 1000 moedas guardadas"
          },
          "cmax": {
            "name": "Ofertas Completas",
            "desc": "Complete os 3 ramos de Runas do Reino"
          },
          "rev": {
            "name": "Segunda Chance",
            "desc": "Reviva uma vez em uma partida"
          },
          "prova": {
            "name": "Provado",
            "desc": "Chegue a 5:00 com o Selo da Provação no nível máximo"
          },
          "fast": {
            "name": "Jejum e Oração",
            "desc": "Chegue a 5:00 usando apenas a arma inicial"
          },
          "nodmg": {
            "name": "Intocável",
            "desc": "Chegue a 2:00 sem sofrer nenhum dano"
          },
          "mend": {
            "name": "Humildade",
            "desc": "Chegue a 3:00 com o Mendigo de Betesda"
          },
          "r25": {
            "name": "Dedicação",
            "desc": "Jogue 25 partidas"
          },
          "r100": {
            "name": "Veterano da Fé",
            "desc": "Jogue 100 partidas"
          }
        },
        "sections": {
          "k25": "COMBATE",
          "t1": "TEMPO",
          "vig15": "VIGÍLIA ETERNA",
          "b1": "CHEFES",
          "l10": "NÍVEL DE FÉ",
          "w4": "BUILD",
          "h1": "HERÓIS",
          "ww2": "MUNDOS",
          "d1": "DESAFIO DO DIA",
          "c1": "TESOUROS",
          "rev": "DESAFIOS",
          "r25": "JORNADA"
        }
      },
      "verses": {
        "home": {
          "0": {
            "text": "Fortalecei-vos no Senhor e na força do seu poder.",
            "ref": "Efésios 6:10"
          },
          "1": {
            "text": "Revesti-vos de toda a armadura de Deus.",
            "ref": "Efésios 6:11"
          },
          "2": {
            "text": "Nossa luta não é contra carne e sangue.",
            "ref": "Efésios 6:12"
          },
          "3": {
            "text": "Tomai toda a armadura de Deus.",
            "ref": "Efésios 6:13"
          },
          "4": {
            "text": "O escudo da fé apaga os dardos inflamados.",
            "ref": "Efésios 6:16"
          },
          "5": {
            "text": "O capacete da salvação e a espada do Espírito.",
            "ref": "Efésios 6:17"
          },
          "6": {
            "text": "As armas da nossa luta não são carnais.",
            "ref": "2 Coríntios 10:4"
          },
          "7": {
            "text": "Maior é o que está em vós do que o que está no mundo.",
            "ref": "1 João 4:4"
          },
          "8": {
            "text": "Resisti ao diabo, e ele fugirá de vós.",
            "ref": "Tiago 4:7"
          },
          "9": {
            "text": "Somos mais do que vencedores por aquele que nos amou.",
            "ref": "Romanos 8:37"
          },
          "10": {
            "text": "Posso todas as coisas naquele que me fortalece.",
            "ref": "Filipenses 4:13"
          },
          "11": {
            "text": "Sê forte e corajoso; o Senhor é contigo.",
            "ref": "Josué 1:9"
          },
          "12": {
            "text": "O Senhor é a minha luz e a minha salvação.",
            "ref": "Salmos 27:1"
          },
          "13": {
            "text": "O Senhor é meu rochedo, fortaleza e libertador.",
            "ref": "Salmos 18:2"
          },
          "14": {
            "text": "Aquele que habita no esconderijo do Altíssimo.",
            "ref": "Salmos 91:1"
          },
          "15": {
            "text": "Ele é o meu Deus, o meu refúgio e a minha fortaleza.",
            "ref": "Salmos 91:2"
          },
          "16": {
            "text": "Não temerei mal algum, porque tu estás comigo.",
            "ref": "Salmos 23:4"
          },
          "17": {
            "text": "Não temas, porque eu sou contigo.",
            "ref": "Isaías 41:10"
          },
          "18": {
            "text": "Os que esperam no Senhor renovarão as suas forças.",
            "ref": "Isaías 40:31"
          },
          "19": {
            "text": "Deus nos deu espírito de fortaleza, amor e moderação.",
            "ref": "2 Timóteo 1:7"
          },
          "20": {
            "text": "Vigiai, estai firmes na fé.",
            "ref": "1 Coríntios 16:13"
          },
          "21": {
            "text": "Sede sóbrios, vigiai; resisti firmes na fé.",
            "ref": "1 Pedro 5:8–9"
          },
          "22": {
            "text": "Não te deixes vencer do mal, mas vence o mal com o bem.",
            "ref": "Romanos 12:21"
          },
          "23": {
            "text": "O Deus de paz esmagará Satanás debaixo dos vossos pés.",
            "ref": "Romanos 16:20"
          },
          "24": {
            "text": "Deus vos dá autoridade sobre toda a força do inimigo.",
            "ref": "Lucas 10:19"
          },
          "25": {
            "text": "Em meu nome expulsarão demônios.",
            "ref": "Marcos 16:17"
          },
          "26": {
            "text": "Tudo é possível ao que crê.",
            "ref": "Marcos 9:23"
          },
          "27": {
            "text": "Se tiverdes fé como um grão de mostarda.",
            "ref": "Mateus 17:20"
          },
          "28": {
            "text": "A fé é o firme fundamento das coisas que se esperam.",
            "ref": "Hebreus 11:1"
          },
          "29": {
            "text": "Sem fé é impossível agradar a Deus.",
            "ref": "Hebreus 11:6"
          },
          "30": {
            "text": "Permanecem a fé, a esperança e o amor.",
            "ref": "1 Coríntios 13:13"
          },
          "31": {
            "text": "O Senhor adestra as minhas mãos para a peleja.",
            "ref": "Salmos 144:1"
          },
          "32": {
            "text": "A vitória vem do Senhor.",
            "ref": "Provérbios 21:31"
          },
          "33": {
            "text": "O Senhor vosso Deus peleja por vós.",
            "ref": "Deuteronômio 20:4"
          },
          "34": {
            "text": "A peleja não é vossa, senão de Deus.",
            "ref": "2 Crônicas 20:15"
          },
          "35": {
            "text": "O Senhor pelejará por vós.",
            "ref": "Êxodo 14:14"
          },
          "36": {
            "text": "Deus é nosso refúgio e fortaleza, socorro na angústia.",
            "ref": "Salmos 46:1"
          },
          "37": {
            "text": "O anjo do Senhor acampa-se ao redor dos que o temem.",
            "ref": "Salmos 34:7"
          },
          "38": {
            "text": "O Senhor te guardará de todo mal.",
            "ref": "Salmos 121:7"
          },
          "39": {
            "text": "Toda arma forjada contra ti não prosperará.",
            "ref": "Isaías 54:17"
          },
          "40": {
            "text": "O Senhor é bom, fortaleza no dia da angústia.",
            "ref": "Naum 1:7"
          },
          "41": {
            "text": "Deus é a minha rocha; nele confiarei.",
            "ref": "2 Samuel 22:3"
          },
          "42": {
            "text": "O Senhor é a minha força e o meu escudo.",
            "ref": "Salmos 28:7"
          },
          "43": {
            "text": "O Senhor está comigo; não temerei.",
            "ref": "Salmos 118:6"
          },
          "44": {
            "text": "A tribulação produz perseverança; a perseverança, experiência.",
            "ref": "Romanos 5:3–4"
          },
          "45": {
            "text": "Bem-aventurado quem suporta a provação.",
            "ref": "Tiago 1:12"
          },
          "46": {
            "text": "Orai sem cessar.",
            "ref": "1 Tessalonicenses 5:17"
          },
          "47": {
            "text": "Vigiai e orai, para que não entreis em tentação.",
            "ref": "Mateus 26:41"
          },
          "48": {
            "text": "Combati o bom combate, acabei a carreira, guardei a fé.",
            "ref": "2 Timóteo 4:7"
          },
          "49": {
            "text": "Eles o venceram pelo sangue do Cordeiro e pelo testemunho.",
            "ref": "Apocalipse 12:11"
          }
        },
        "end": {
          "interrupted": {
            "text": "Aquietai-vos, e sabei que eu sou Deus.",
            "ref": "Salmos 46:10"
          },
          "lose": {
            "0": {
              "text": "Posso todas as coisas em Cristo que me fortalece.",
              "ref": "Filipenses 4:13"
            },
            "1": {
              "text": "O Senhor é a minha luz e a minha salvação; a quem temerei?",
              "ref": "Salmos 27:1"
            },
            "2": {
              "text": "Esforça-te, e tem bom ânimo.",
              "ref": "Josué 1:9"
            }
          },
          "win": {
            "0": {
              "text": "Combati o bom combate, acabei a carreira, guardei a fé.",
              "ref": "2 Timóteo 4:7"
            },
            "1": {
              "text": "Se Deus é por nós, quem será contra nós?",
              "ref": "Romanos 8:31"
            },
            "2": {
              "text": "O choro pode durar uma noite, mas a alegria vem pela manhã.",
              "ref": "Salmos 30:5"
            }
          }
        }
      },
      "stories": {
        "davi": {
          "title": "O pastor que virou rei",
          "text": "Davi era o mais novo dos filhos de Jessé e cuidava das ovelhas da família em Belém quando o profeta Samuel o ungiu como futuro rei de Israel. Com uma funda e cinco pedras lisas, enfrentou o gigante Golias confiando no nome do Senhor e venceu. Perseguido por Saul durante anos, tornou-se rei, escreveu muitos salmos e, mesmo depois de errar gravemente, buscou o perdão de Deus.",
          "ref": "1 Samuel 16–17; 2 Samuel 5:1-5"
        },
        "paulo": {
          "title": "De perseguidor a apóstolo",
          "text": "Saulo de Tarso perseguia a igreja com zelo, até encontrar Jesus ressuscitado no caminho de Damasco, ficar cego por alguns dias e ser transformado. Como Paulo, percorreu cidades e mares anunciando o evangelho, fundou igrejas e escreveu cartas que formam grande parte do Novo Testamento. Foi preso, açoitado e naufragou, mas seguiu firme até o fim.",
          "ref": "Atos 9:1-19; 2 Coríntios 11:23-28; 2 Timóteo 4:7"
        },
        "debora": {
          "title": "A juíza sob a palmeira",
          "text": "Débora era profetisa e julgava Israel sentada debaixo de uma palmeira, onde o povo vinha buscar justiça. Quando os cananeus oprimiam Israel com seus carros de ferro, ela chamou Baraque e anunciou que o Senhor entregaria o general Sísera em suas mãos. Acompanhou o exército, Israel venceu, e ela celebrou a vitória em um cântico. Depois disso, a terra teve paz por quarenta anos.",
          "ref": "Juízes 4–5"
        },
        "sansao": {
          "title": "O nazireu de força extraordinária",
          "text": "Consagrado a Deus desde antes de nascer, Sansão recebeu do Senhor uma força extraordinária para livrar Israel dos filisteus. Venceu um leão e derrotou mil homens com uma queixada de jumento. Traído por Dalila, perdeu o cabelo, foi capturado e cegado. No fim, clamou ao Senhor e, ao derrubar as colunas do templo de Dagom, venceu na morte mais inimigos do que em toda a vida.",
          "ref": "Juízes 13–16"
        },
        "ester": {
          "title": "Rainha para tal tempo",
          "text": "Criada pelo primo Mardoqueu, a judia Ester tornou-se rainha da Pérsia. Quando o ministro Hamã tramou a destruição de todo o seu povo, ela pediu que os judeus jejuassem por ela e, arriscando a vida, apresentou-se sem ser chamada diante do rei Assuero. Revelou quem era e intercedeu pelo seu povo, que foi salvo.",
          "ref": "Ester 4:14–5:2; 7:3-6"
        },
        "elias": {
          "title": "O profeta do fogo",
          "text": "Elias foi profeta em Israel nos dias do rei Acabe, quando o povo se curvava a Baal. No monte Carmelo, desafiou os profetas de Baal, e o Senhor respondeu com fogo do céu. Depois, desanimado e fugindo de Jezabel, encontrou Deus em uma voz mansa e delicada. Ao fim de seu ministério, foi levado ao céu em um redemoinho, com carros e cavalos de fogo.",
          "ref": "1 Reis 18:20-39; 19:11-13; 2 Reis 2:11"
        },
        "mendigo": {
          "title": "Trinta e oito anos à espera",
          "text": "Junto ao tanque de Betesda, em Jerusalém, jazia um homem paralítico havia trinta e oito anos, esperando ser o primeiro a entrar na água quando ela se agitasse. Jesus o viu, perguntou se ele queria ser curado e ordenou que se levantasse, tomasse o seu leito e andasse. Na mesma hora o homem ficou são e saiu caminhando, carregando a maca que antes o carregava.",
          "ref": "João 5:1-9"
        },
        "gideao": {
          "title": "O menor da casa mais fraca",
          "text": "Gideão debulhava trigo escondido num lagar, com medo dos midianitas, quando o anjo do Senhor o chamou de homem valente. Mesmo se dizendo o menor da casa de seu pai, obedeceu. O Senhor reduziu o exército de trinta e dois mil para trezentos homens, armados apenas com trombetas, jarros e tochas. Ao quebrarem os jarros durante a noite, os midianitas fugiram em pânico.",
          "ref": "Juízes 6–7"
        },
        "pedro": {
          "title": "O pescador que virou pedra",
          "text": "Simão era pescador na Galileia quando Jesus o chamou para ser pescador de homens e lhe deu o nome Pedro. Confessou Jesus como o Cristo e, ainda assim, o negou três vezes na noite em que o Mestre foi preso. Depois da ressurreição, Jesus o restaurou à beira do lago e o encarregou de cuidar de suas ovelhas. No Pentecostes, Pedro pregou com ousadia, e cerca de três mil pessoas creram.",
          "ref": "Mateus 16:13-19; João 21:15-17; Atos 2:14-41"
        },
        "moises": {
          "title": "O libertador e legislador",
          "text": "Salvo das águas do Nilo ainda bebê e criado no palácio do Faraó, Moisés fugiu para Midiã, onde Deus o chamou de uma sarça em chamas para libertar o povo hebreu do Egito. Conduziu Israel pelo mar aberto e, no monte Sinai, recebeu a Lei. Por quarenta anos guiou o povo no deserto e, do monte Nebo, viu a terra prometida, sem entrar nela.",
          "ref": "Êxodo 3; 14; 20; Deuteronômio 34:1-4"
        },
        "jonathan": {
          "title": "O amigo leal de Davi",
          "text": "Filho do rei Saul e herdeiro do trono, Jônatas era um guerreiro corajoso que, com seu escudeiro, atacou um posto filisteu confiando no Senhor. Fez aliança com Davi e lhe entregou seu manto, suas armas e seu arco, mesmo sabendo que Davi seria o próximo rei. Defendeu o amigo diante de Saul e o ajudou a fugir. Morreu em batalha ao lado do pai, e Davi lamentou a sua perda.",
          "ref": "1 Samuel 14:1-14; 18:1-4; 20; 2 Samuel 1:26"
        },
        "josue": {
          "title": "O sucessor de Moisés",
          "text": "Josué serviu a Moisés desde jovem e foi escolhido para levar Israel à terra prometida. O Senhor lhe disse que fosse forte e corajoso. Diante de Jericó, o povo marchou ao redor da cidade por sete dias, com sacerdotes tocando trombetas, e as muralhas caíram. Josué liderou a conquista de Canaã e, no fim da vida, desafiou Israel a escolher a quem serviria: ele e a sua casa serviriam ao Senhor.",
          "ref": "Josué 1:6-9; 6; 24:15"
        },
        "baltasar": {
          "title": "O sábio que seguiu a estrela",
          "text": "Magos vindos do Oriente viram uma estrela no céu e atravessaram o deserto para adorar o rei que acabara de nascer. Perguntaram por ele em Jerusalém, e o rei Herodes, perturbado, tentou usá-los para encontrar o menino. Guiados pela estrela até Belém, os sábios se prostraram diante de Jesus e lhe ofereceram ouro, incenso e mirra. Avisados em sonho, voltaram para casa por outro caminho, sem revelar a Herodes onde o menino estava.",
          "ref": "Mateus 2:1-12"
        },
        "lucifer": {
          "title": "A estrela da manhã que caiu",
          "text": "Segundo as Escrituras, Lúcifer, a estrela da manhã, foi criado por Deus belo, sábio e poderoso, mas o orgulho tomou o seu coração: ele quis subir acima das estrelas de Deus e ser semelhante ao Altíssimo. Foi lançado do céu, e Jesus disse que o viu cair como um relâmpago. Desde então ele se disfarça de anjo de luz, engana, acusa os santos e tenta os homens, mas o seu fim já foi decretado. No Fé Survivor, vencido na Vigília Eterna, ele luta como sinal de que as trevas não têm a última palavra: quem se exalta cai, e a vitória pertence ao Cordeiro.",
          "ref": "Isaías 14:12-15; Ezequiel 28:12-17; Lucas 10:18; 2 Coríntios 11:14; Apocalipse 12:7-9; 20:10"
        },
        "felipe": {
          "title": "O evangelista do caminho do deserto",
          "text": "Felipe foi um dos sete servos escolhidos pela igreja de Jerusalém e pregou o evangelho em Samaria, com sinais e grande alegria. Um dia, um anjo do Senhor o enviou ao caminho deserto que desce de Jerusalém para Gaza. Ali ele encontrou um eunuco etíope, oficial da rainha Candace, lendo o profeta Isaías em seu carro. Felipe perguntou: “Entendes o que lês?” e, começando por aquela Escritura, anunciou-lhe a Jesus. O homem creu e foi batizado ali mesmo, junto à água. Então o Espírito do Senhor arrebatou Felipe, e o eunuco seguiu seu caminho cheio de alegria. Felipe reapareceu em Azoto e pregou em todas as cidades até chegar a Cesareia.",
          "ref": "Atos 6:5; 8:5-8, 26-40; 21:8"
        }
      },
      "skins": {
        "classic": {
          "name": "Clássica",
          "tag": "Visual original",
          "desc": "O herói como foi desenhado no início da jornada."
        },
        "davi": {
          "rei": {
            "name": "Rei Davi",
            "tag": "O ungido de Israel",
            "desc": "O pastor que virou rei: manto carmesim, colar de arminho e a coroa de Judá.",
            "ref": "2 Samuel 5:3"
          },
          "natal2026": {
            "name": "Pastor de Belém",
            "tag": "A cidade de Davi",
            "desc": "Gorro de lã com neve, manto azul-noite e um broche de estrela: o pastor que voltou à sua Belém numa noite fria.",
            "ref": "Lucas 2:11"
          }
        },
        "paulo": {
          "armadura": {
            "name": "Soldado de Cristo",
            "tag": "A armadura de Deus",
            "desc": "Elmo da salvação, couraça da justiça e o cinto da verdade, como na carta aos Efésios.",
            "ref": "Efésios 6:11"
          },
          "natal2026": {
            "name": "Mensageiro da Boa Notícia",
            "tag": "Não temais",
            "desc": "Manto azul-gelo e capuz com neve: o mensageiro que leva a notícia de grande alegria pelas colinas.",
            "ref": "Lucas 2:10"
          }
        },
        "debora": {
          "palmeira": {
            "name": "Profetisa da Palmeira",
            "tag": "Juíza sob a palmeira",
            "desc": "Veste índigo e coroa de folhas de palmeira, como quem julgava Israel à sombra da árvore.",
            "ref": "Juízes 4:5"
          },
          "natal2026": {
            "name": "Profetisa da Estrela",
            "tag": "Julgava sob a palmeira nevada",
            "desc": "Coroa de palmas com neve e uma estrela dourada sobre a testa, em veste índigo de inverno.",
            "ref": "Isaías 60:1"
          }
        },
        "sansao": {
          "gaza": {
            "name": "Quebra-Colunas",
            "tag": "O nazireu de Gaza",
            "desc": "Faixa de guerra na testa e correias de ferro: o juiz que derrubou as colunas do templo.",
            "ref": "Juízes 16:30"
          },
          "natal2026": {
            "name": "Nazireu do Inverno",
            "tag": "Força que vence o frio",
            "desc": "Faixa de pele branca na testa, ombreira de gelo e túnica azul-ferro: a força do nazireu em noite de neve.",
            "ref": "Juízes 13:5"
          }
        },
        "ester": {
          "persia": {
            "name": "Rainha da Pérsia",
            "tag": "Para tal tempo como este",
            "desc": "Azul-real e prata, com o véu que acompanhou a rainha ao salão do rei Assuero.",
            "ref": "Ester 4:14"
          },
          "natal2026": {
            "name": "Rainha dos Magos",
            "tag": "Luz de prata sobre a neve",
            "desc": "Tiara de cristais de gelo e véu prateado: a rainha vestida para receber os sábios do Oriente.",
            "ref": "Mateus 2:2"
          }
        },
        "elias": {
          "fogo": {
            "name": "Carro de Fogo",
            "tag": "Arrebatado em um redemoinho",
            "desc": "O manto em brasa do profeta que subiu ao céu num carro de fogo.",
            "ref": "2 Reis 2:11"
          },
          "natal2026": {
            "name": "Profeta da Lareira",
            "tag": "Brasas contra a noite",
            "desc": "Manto cor de brasa com capuz nevado e um adorno de estrela: calor para a noite mais fria da Judeia.",
            "ref": "1 Reis 19:12"
          }
        },
        "mendigo": {
          "curado": {
            "name": "Curado em Betesda",
            "tag": "Levanta-te, toma o teu leito",
            "desc": "Túnica de linho limpo e uma aura de graça: o homem que deixou a maca e andou.",
            "ref": "João 5:8"
          },
          "natal2026": {
            "name": "Peregrino de Belém",
            "tag": "Procurando abrigo",
            "desc": "Gorro remendado com neve e um broche de luz no manto: o peregrino que achou o estábulo.",
            "ref": "Lucas 2:7"
          }
        },
        "gideao": {
          "trezentos": {
            "name": "Valente dos Trezentos",
            "tag": "A espada do Senhor e de Gideão",
            "desc": "Manto da meia-noite e elmo de bronze para a vigília em que os jarros se quebraram.",
            "ref": "Juízes 7:20"
          },
          "natal2026": {
            "name": "Vigia da Noite Fria",
            "tag": "Trezentos sob as estrelas",
            "desc": "Manto azul-meia-noite e elmo de bronze coberto de neve: o vigia que guarda o campo dos pastores.",
            "ref": "Lucas 2:8"
          }
        },
        "pedro": {
          "chaves": {
            "name": "Guardião das Chaves",
            "tag": "A rocha sobre a qual a igreja foi edificada",
            "desc": "Veste de linho marfim e as chaves do Reino dos céus à vista.",
            "ref": "Mateus 16:19"
          },
          "natal2026": {
            "name": "Pescador do Inverno",
            "tag": "Rede e lã contra o frio",
            "desc": "Gorro de lã verde-mar com neve e túnica marfim: o pescador que também ouviu a notícia da estrela.",
            "ref": "Mateus 4:19"
          }
        },
        "moises": {
          "sinai": {
            "name": "Face Resplandecente",
            "tag": "Do monte Sinai",
            "desc": "Depois de falar com Deus, o rosto de Moisés brilhava: raios de luz e manto de azul profundo.",
            "ref": "Êxodo 34:29"
          },
          "natal2026": {
            "name": "Pastor do Sinai",
            "tag": "A luz que guia o rebanho",
            "desc": "Capuz de lã e raios dourados atrás da cabeça: o pastor de Midiã guiado por uma estrela no deserto frio.",
            "ref": "Êxodo 3:1"
          }
        },
        "jonathan": {
          "principe": {
            "name": "Príncipe da Aliança",
            "tag": "O filho do rei, amigo de Davi",
            "desc": "Túnica púrpura e diadema de ouro: o herdeiro que entregou o manto a Davi.",
            "ref": "1 Samuel 18:4"
          },
          "natal2026": {
            "name": "Príncipe da Estrela",
            "tag": "Aliança sob o céu de inverno",
            "desc": "Diadema de ouro com cristal de gelo e túnica azul-real: o herdeiro que seguiu a luz da aliança.",
            "ref": "Números 24:17"
          }
        },
        "josue": {
          "comandante": {
            "name": "Comandante do Senhor",
            "tag": "Capitão do exército do Senhor",
            "desc": "Azul celeste e asas de luz: a visão que se apresentou a Josué diante de Jericó.",
            "ref": "Josué 5:14"
          },
          "natal2026": {
            "name": "Capitão da Estrela",
            "tag": "O comandante vestido de luz",
            "desc": "Manto azul celeste, elmo de gelo e uma estrela dourada no peito: o capitão que conduz o exército à luz.",
            "ref": "Josué 1:9"
          }
        },
        "baltasar": {
          "sabio_saba": {
            "name": "Sábio de Sabá",
            "tag": "Presentes de reis",
            "desc": "Turbante marfim, manto carmesim e capa verde-esmeralda: o sábio vindo das terras do sul trazendo ouro e especiarias.",
            "ref": "1 Reis 10:1-2"
          },
          "natal2026": {
            "name": "Astrólogo de Belém",
            "tag": "Vimos a sua estrela",
            "desc": "Manto branco de inverno com bordas azul-noite, turbante coberto de neve e uma estrela dourada no peito: o mago que seguiu a luz até Belém.",
            "ref": "Mateus 2:2"
          }
        }
      }
    },
    "ui": {
      "news": {
        "title": "Notas da Versão",
        "empty": "Nenhuma nota nesta versão."
      },
      "boot": {
        "loading": "CARREGANDO",
        "preparing": "Preparando o jogo…",
        "signingIn": "Entrando no Google Play Games…",
        "tapToStart": "Toque para iniciar",
        "lang": {
          "title": "Escolha seu idioma",
          "detected": "Idioma do seu aparelho",
          "other": "Outros idiomas"
        }
      },
      "skins": {
        "change": "Trocar",
        "equipped": "Equipada",
        "shop": "LOJA",
        "done": "Pronto",
        "needCoins": "Faltam {missing} moedas para a skin {name}."
      },
      "upgrade": {
        "needCoins": "Faltam {missing} moedas para esse aprimoramento."
      },
      "play": {
        "signIn": "Entrar no Google Play Games",
        "signInSub": "Entre para competir e salvar suas conquistas",
        "signInAch": "Entre no Google Play Games para ver as conquistas."
      },
      "run": {
        "coinsSaved": "+{amount} moedas guardadas",
        "coinsGained": "+{amount} moedas!"
      },
      "daily": {
        "toast": "Desafio do Dia | {hero} | {world}",
        "points": "Pontos do dia"
      },
      "powers": {
        "stopped": "{name}: {seconds} s parado no tempo",
        "attackBuff": "{name}: +{pct}% de ataque por {seconds} s",
        "cooldown": "{name} em {seconds} s",
        "speedBuff": "+{pct}% de velocidade de ataque por {seconds} s.",
        "royalShield": "Coragem da Rainha: Escudo Divino",
        "arrowLabel": "Flecha de Sinal",
        "stoneLabel": "Pedra Lisa"
      },
      "settings": {
        "eraseConfirm": "apagar TUDO? clique de novo"
      },
      "store": {
        "confirmBuy": "Confirmar compra? ({coins})",
        "orUnlock": "Ou desbloqueie agora, de forma permanente:",
        "waitPrev": "Aguarde a compra anterior terminar."
      },
      "profile": {
        "nameMin": "Use pelo menos {min} caracteres."
      },
      "weather": {
        "sandstorm": "Tempestade de Areia",
        "sandstormSub": "O vento empurra tudo",
        "sandstormNow": "Tempestade de Areia!",
        "snow": "Nevasca",
        "snowSub": "A neve cobre o caminho"
      },
      "backup": {
        "replaceTitle": "Substituir o backup?",
        "replaceBody": "O backup na nuvem ({date}) tem {runs} partidas e este aparelho tem {localRuns}. Salvar agora troca o backup por um progresso menor.",
        "replaceBtn": "Substituir"
      },
      "enemy": {
        "frostDecree": "Geada do decreto",
        "herodDecree": "Decreto de Herodes"
      },
      "toast": {
        "runToLight": "Corra para a luz dourada!",
        "hellFire": "Fogo Infernal! Saia das marcas"
      },
      "language": {
        "coverage": "{pct}% traduzido"
      }
    },
    "gameplay": {
      "toast": {
        "killMilestone": "{count} demônios derrotados!",
        "bossDefeatedVigil": "Chefe derrotado! A vigília continua.",
        "dragonFell": "O Dragão caiu! Resista até o amanhecer",
        "bossDefeatedArk": "Chefe derrotado! A Arca da Aliança apareceu",
        "activeSlotsFull": "Você já possui 2 habilidades ativas neste modo.",
        "masteryReached": "Maestria alcançada: {name}",
        "breadOfLife": "Pão da Vida +{amount} Salvação",
        "manna": "Maná do céu! Toda a fé vem até você",
        "divineShield": "Escudo Divino: {seconds}s invencível",
        "ark": "Arca da Aliança!",
        "fireFromHeaven": "Fogo do Céu!",
        "iceFromHeaven": "Gelo do Céu! Inimigos congelados por {seconds}s",
        "resurrectionMantle": "Manto da Ressurreição! Você foi restaurado.",
        "batSwarm": "Uma revoada de morcegos demoníacos!",
        "demonsSurround": "Os demônios cercam você!",
        "eliteApproaches": "Um demônio poderoso se aproxima",
        "vigilStart": "Vigília Eterna: não há amanhecer. Sobreviva o quanto puder!",
        "nightStart": "Resista às trevas! Sua fé é sua força",
        "resistDarkness": "Resista às trevas!",
        "keepOneBlessing": "Mantenha ao menos uma bênção disponível para esta escolha.",
        "blessingBanished": "Bênção banida desta partida.",
        "demonsRetreat": "Os demônios recuam!",
        "demonsCalled": "Os demônios são chamados!",
        "lowSalvation": "Salvação baixa! Procure o Pão da Vida",
        "somethingTerrible": "Algo terrível se aproxima…",
        "bossWeakening": "O chefe está enfraquecendo!",
        "reborn": "Você renasceu! Escolha uma bênção",
        "supremeEvolution": "Evolução Suprema: {name}!",
        "deborahSong": "Canto de Débora: a Fé vem até você",
        "nazireeFury": "Fúria Nazireia!",
        "watersParted": "As águas se abrem!",
        "questComplete": "Missão cumprida: {name} (+{reward} ouro)",
        "winterSpirits": "Os espíritos do inverno são chamados!",
        "skyFallsSilent": "O céu se cala… algo se aproxima",
        "summonWraiths": "Espectros Demoníacos são invocados!",
        "summonAngels": "Anjos de Luz são invocados!",
        "supremeReady": "Evolução Suprema pronta: {name}! Ela aparece na próxima Arca"
      },
      "banner": {
        "finalHour": {
          "title": "HORA FINAL",
          "sub": "Os demônios se enfurecem"
        },
        "supremeEvolution": "Evolução Suprema"
      },
      "timeMsg": {
        "stillStanding": "Você ainda está de pé. Continue!",
        "demonsStronger": "Os demônios estão ficando mais fortes…",
        "halfNight": "Metade da noite! Resista!",
        "darkness": "A escuridão se aprofunda…",
        "oneMinute": "Falta 1 minuto para o amanhecer!",
        "dawnComing": "O amanhecer está chegando!",
        "littleMore": "Só mais um pouco…"
      },
      "hint": {
        "moveTouch": "Arraste no lado esquerdo para se mover",
        "moveKeys": "Mova-se com WASD ou as setas",
        "aimTouch": "Arraste no lado direito para mirar e atirar",
        "aimMouse": "Mire com o mouse e clique para atirar",
        "autoFire": "Suas armas atiram sozinhas",
        "crystals": "Colete os cristais azuis: eles dão Fé",
        "levelUp": "Ao subir de nível, escolha com cuidado!"
      },
      "hitBy": {
        "explosiveDemon": "Demônio Explosivo",
        "bossFlames": "Chamas do chefe"
      },
      "worldUnlocked": "Mundo liberado: {name}!"
    },
    "menu": {
      "shop": "Tesouros do Reino",
      "achievements": "Testemunhos",
      "ranking": "Ranking",
      "meta": "Moedas guardadas: {coins} | Melhor tempo: {best} | Partidas: {runs}",
      "world": "Mundo: {name}",
      "daily": "Desafio do Dia",
      "dailyDone": "Desafio do Dia (feito)",
      "news": "Notícias",
      "chooseHero": "Escolha seu herói da fé"
    },
    "levelUp": {
      "title": {
        "slingEvolved": "A Funda de Davi evoluiu!",
        "evolved": "{name} evoluiu!",
        "awakened": "{name} despertou!",
        "ark": "Bênção da Arca",
        "start": "Bênção inicial",
        "reborn": "Renascido! Nível {level}",
        "levelUp": "Fé aumentou! Nível {level}"
      },
      "sub": {
        "sling": "Escolha um caminho para a sua Funda. Você só poderá seguir um nesta partida.",
        "route": "Escolha uma rota. A maestria do caminho aparecerá em uma próxima escolha.",
        "slots": "Armas {weapons}/{weaponSlots} | Dons {gifts}/{giftSlots} | {actives} — as cartas que você ignorar demoram a voltar",
        "choose": "Escolha uma habilidade"
      },
      "tag": {
        "level": "Nível {from} → {to}",
        "newWeapon": "Nova arma | {n}/{max}",
        "levelOfMax": "Nível {from} → {to}/{max}",
        "newGift": "Novo dom | {n}/{max}",
        "activeLevel": "Ativa | Nível {from} → {to}",
        "newActive": "Habilidade ativa | {control} {n}",
        "evoPath": "Evolução | Caminho",
        "mastery": "✦ Maestria Lendária ✦",
        "evolution": "Evolução | {name}",
        "blessing": "Bênção"
      },
      "control": {
        "button": "botão",
        "key": "tecla"
      },
      "desc": {
        "cooldown": "Recarga de {seconds} s.",
        "cooldownCut": "Recarga −{pct}%.",
        "power": "Potência ×{value}"
      },
      "heal": {
        "name": "Bênção do Pão",
        "desc": "Recupera {amount} de Salvação.",
        "ref": "João 6:35"
      },
      "offer": {
        "name": "Oferta",
        "desc": "+{amount} moedas.",
        "ref": "Lucas 21:1"
      },
      "actives": {
        "unlimited": "Ativas {count} (sem limite)",
        "limited": "Ativas {count}/{max}"
      },
      "stamp": {
        "supreme": "✦ EVOLUÇÃO SUPREMA ✦"
      }
    },
    "hud": {
      "level": "NÍVEL {level}",
      "salvation": "SALVAÇÃO {hp}/{max}",
      "objective": {
        "defeat": "Derrote {name}!",
        "surviveFirstBoss": "Sobreviva | primeiro chefe em {seconds}s",
        "surviveNextBoss": "Sobreviva | próximo chefe em {seconds}s",
        "dawn": "Resista até o amanhecer | faltam {seconds}s",
        "survive": "Sobreviva"
      },
      "slot": {
        "title": "{name} | Nv {level}",
        "pathMastered": "{path} | MAESTRIA: {mastery}",
        "pathEvolving": "{path} | caminho evolutivo",
        "supreme": "✦ Evolução Suprema: {name}",
        "supremeReady": "✦ Evolução Suprema pronta: aparece na próxima Arca",
        "emptyWeapon": "Espaço de arma livre",
        "emptyGift": "Espaço de dom livre"
      },
      "faith": "FÉ",
      "pause": "Pausar",
      "coinsLabel": "Moedas",
      "supremeTag": "✦ Evolução Suprema",
      "faithMult": "Fé ×{n}"
    },
    "endScreen": {
      "weapons": "ARMAS",
      "gifts": "DONS",
      "title": {
        "interrupted": "Jornada interrompida",
        "victory": "Vitória na fé!",
        "vigilEnded": "Vigília encerrada",
        "defeat": "A fé fraquejou"
      },
      "stat": {
        "time": "Tempo",
        "defeated": "Derrotados",
        "faithLevel": "Nível de fé",
        "coins": "Moedas"
      },
      "newRecord": "NOVO RECORDE",
      "restart": "Reiniciar",
      "note": {
        "won": "Você resistiu à noite inteira e derrotou {kills} demônios. Amanheceu!",
        "interrupted": "Suas moedas foram guardadas. Você chegou a {time}.",
        "fellTo": "Você caiu para {enemy} aos {time}.",
        "vigilEnded": "Sua vigília chegou ao fim.",
        "shortOfDawn": "Faltaram {time} para o amanhecer."
      },
      "tipPrefix": "Dica:",
      "revive": "Reviver",
      "watchAd": "assistir anúncio",
      "tryAgain": "Tentar de novo",
      "menu": "Menu"
    },
    "screen": {
      "shop": "Tesouros do Reino",
      "achievements": "Testemunhos",
      "ranking": "Ranking",
      "settings": "Configurações",
      "hero": "Escolha seu herói",
      "evolutions": "Evoluções de Armas",
      "worlds": "Selecione o Mundo",
      "daily": "Desafio do Dia",
      "library": "Biblioteca",
      "store": "Loja",
      "modes": "Escolha o modo",
      "prep": "Preparar a jornada",
      "rate": "Avaliar jogo",
      "profile": "Perfil",
      "xmas": "Evento de Natal"
    },
    "common": {
      "back": "Voltar",
      "continue": "Continuar",
      "comingSoon": "Em breve",
      "close": "Fechar",
      "notNow": "Agora não",
      "save": "Salvar",
      "cancel": "Cancelar",
      "previous": "Anterior",
      "next": "Próximo",
      "linkError": "Não foi possível abrir o link.",
      "max": "MÁX."
    },
    "hero": {
      "locked": "Bloqueado",
      "selected": "Escolhido",
      "masteryLevel": "Maestria Nv {level}",
      "section": {
        "attributes": "ATRIBUTOS",
        "startWeapon": "ARMA INICIAL",
        "grace": "GRAÇA",
        "unlock": "COMO DESBLOQUEAR",
        "heroGrace": "GRAÇA DO HERÓI",
        "personalGrace": "GRAÇA PESSOAL",
        "mastery": "MAESTRIA",
        "heroicPower": "PODER HEROICO"
      },
      "attr": {
        "salvation": "Salvação",
        "power": "Poder",
        "steps": "Passos",
        "wisdom": "Sabedoria",
        "reach": "Alcance"
      },
      "unlock": {
        "lucifer": "Vença o confronto final da Vigília Eterna.",
        "store": "Desbloqueie na Loja."
      },
      "bonus": "Bônus: {bonus}",
      "noGrace": {
        "name": "Nenhuma",
        "desc": "Este herói não tem graça especial."
      },
      "noGraceLib": {
        "name": "NENHUMA",
        "desc": "Sem passiva, escudo ou cura. Desafio para experientes."
      },
      "noMastery": {
        "name": "SEM MAESTRIA",
        "desc": "Sem bônus de classe."
      },
      "nextMastery": "PRÓXIMA M{n} · {name}",
      "masteryReq": "{perk} — {quest} com {hero}",
      "maxMastery": "MAESTRIA MÁXIMA",
      "levelShort": "Nv {level}",
      "unlocked": {
        "title": "{name} desbloqueado!",
        "sub": "Escolha-o na tela de Herói",
        "badge": "NOVO HERÓI"
      },
      "watchAd": "Assistir anúncio ({n}/{total})",
      "wallet": "Você tem {coins} moedas",
      "walletAvg": " | média de {avg} por partida ({runs} partidas)",
      "questAds": "Assistir {total} anúncios ({n}/{total})",
      "goToStore": "Ir à Loja",
      "defaultName": "Herói",
      "hud": {
        "zeal": "Zelo ×{n}",
        "furyActive": "FÚRIA!",
        "fury": "Fúria",
        "fireFromHeaven": "Fogo do Céu",
        "waters": "Águas",
        "freeSwaps": "Trocas grátis {n}",
        "fallenAngel": "Anjo Caído",
        "angelOfLight": "Anjo de Luz"
      }
    },
    "modes": {
      "dawn": {
        "name": "Amanhecer",
        "desc": "Modo padrão. Sobreviva 10 minutos de noite, derrote os 5 chefes e vença ao amanhecer."
      },
      "vigil": {
        "name": "Vigília Eterna",
        "desc": "Sem amanhecer: a partida só acaba com a morte. Os chefes voltam a cada 90 s, os inimigos ficam mais fortes sem parar e o limite sobe para 6 armas, 6 dons e 3 habilidades ativas. A Fé cresce mais devagar. Sobreviva o máximo que puder.",
        "unlockHint": "Vença o Amanhecer",
        "locked": "Vença o Amanhecer uma vez para liberar a Vigília Eterna."
      },
      "upcoming": {
        "name": "Em breve",
        "desc": "Um novo modo está em preparação."
      },
      "play": "Jogar"
    },
    "ads": {
      "testTitle": "Anúncio de teste",
      "simRewarded": "Simulando anúncio recompensado…",
      "simInterstitial": "Simulando anúncio intersticial…",
      "unavailable": "Anúncio indisponível agora",
      "loading": "Carregando anúncio…",
      "unavailableRetry": "Anúncio indisponível agora. Tente de novo em instantes.",
      "rewardChoiceTools": "Anúncio recompensado: +1 uso de Banir e +1 uso de Pular nesta partida.",
      "dailyLimit": "Limite diário",
      "coinAds": "anúncios de moedas",
      "plusCoins": "+{amount} moedas",
      "adLeft": "anúncio · restam {left} hoje",
      "bonus": "BÔNUS DO ANÚNCIO",
      "interstitialIncoming": "Um breve anúncio está vindo…",
      "inSeconds": "em {n} s"
    },
    "choiceTools": {
      "newBlessings": "Novas Bênçãos (ADS)",
      "plusOneEach": "+1 de cada | AD",
      "banish": "BANIR",
      "skip": "PULAR",
      "banishTitle": "Remova uma bênção das próximas escolhas desta partida.",
      "skipTitle": "Encerre esta escolha sem selecionar uma bênção e ganhe um pouco de XP.",
      "banishPrompt": "Toque em uma bênção para bani-la desta partida.",
      "freeRerolls": "Novas Bênçãos ({n} grátis)"
    },
    "store": {
      "product": {
        "starter": "Pacote inicial",
        "noads": "Remover anúncios",
        "coins1": "Bolsa de Moedas",
        "coins2": "Cofre de Moedas",
        "coins3": "Tesouro Real"
      },
      "tag": {
        "mostPopular": "Mais popular",
        "bestValue": "Melhor valor"
      },
      "section": {
        "coins": "Moedas",
        "heroes": "Heróis",
        "skins": "Skins",
        "icons": "Ícones",
        "extras": "Anúncios e compras"
      },
      "badge": {
        "oneTime": "Oferta única",
        "single": "Única"
      },
      "deny": {
        "hero": "Faltam {missing} moedas para desbloquear {name}.",
        "icon": "Faltam {missing} moedas para desbloquear o ícone {name}."
      },
      "confirmPurchase": "Confirmar compra? ({cost})",
      "heroUnlocked": {
        "title": "Herói desbloqueado",
        "sub": "{name} já está disponível na tela de Herói."
      },
      "iconUnlocked": {
        "title": "Ícone desbloqueado",
        "sub": "{name} já está disponível no seu Perfil."
      },
      "offers": {
        "title": "Ofertas",
        "hint": "Arraste para o lado para ver mais."
      },
      "starter": {
        "subShort": "{coins} moedas | {hero} | {world}",
        "unlocked": "Pacote inicial liberado!",
        "hint": "Oferta única para começar a jornada.",
        "subLong": "{coins} moedas | herói {hero} | {world} | sem anúncios intersticiais"
      },
      "coinsCount": "{count} moedas",
      "coinsAdded": "+{amount} moedas adicionadas à sua carteira.",
      "coinPacks": "Pacotes de moedas",
      "bonus": "+{pct}% bônus",
      "owned": "Adquirido",
      "heroes": {
        "hint": "Desbloqueie com moedas. Depois, escolha o herói na tela de preparação.",
        "earnInGame": "Conquiste em jogo"
      },
      "unlocked": "Desbloqueado",
      "unlockCost": "Desbloquear | {cost} moedas",
      "skins": {
        "title": "Skins de heróis",
        "hint": "Cada skin custa {price} moedas e traz um ícone de perfil exclusivo. Equipe aqui ou na tela de herói."
      },
      "requires": "Requer {name}",
      "inUse": "Em uso",
      "equip": "Equipar",
      "skinEquipped": "Skin equipada: {name}",
      "buyCost": "Comprar | {cost} moedas",
      "free": "Grátis",
      "rarity": {
        "rare": "Rara",
        "epic": "Épica",
        "legendary": "Lendária"
      },
      "useOnProfile": "Usar no perfil",
      "iconUpdated": "Ícone atualizado!",
      "demonIconDefault": "Ícone de demônio para seu perfil.",
      "icons": {
        "title": "Ícones de perfil",
        "hint": "Compre ícones de demônios e chefes para usar no seu Perfil. Os ícones dos heróis são liberados com cada herói e o ícone de cada skin vem junto com a skin (aba Skins).",
        "demons": "Demônios",
        "demonsHint": "Todos custam {cost} moedas.",
        "bosses": "Chefes",
        "bossesHint": "Quanto mais forte o chefe, mais caro o ícone."
      },
      "noads": {
        "sub": "Sem interrupções. Anúncios opcionais com recompensa continuam.",
        "removed": "Anúncios removidos",
        "thanks": "Obrigado por apoiar o jogo!"
      },
      "purchased": "Comprado",
      "buy": "Comprar",
      "starterModal": {
        "sub": "Primeira compra | oferta única",
        "hero": "Sansão, o Juiz: herói desbloqueado",
        "world": "{world}: mundo desbloqueado (+25% de moedas)",
        "noAds": "Sem anúncios intersticiais para sempre",
        "buyFor": "Comprar por {price}",
        "note": "Oferta única. Não se repete."
      },
      "legacyConverted": "Tesouros antigos convertidos: +{amount} moedas.",
      "adCoin": {
        "free": "+{amount} grátis",
        "tomorrow": "Grátis amanhã",
        "limit": "Você já usou os {max} anúncios de hoje. Volte amanhã!",
        "gained": "+{amount} moedas!"
      },
      "skinUnlocked": {
        "title": "Skin desbloqueada",
        "sub": "{skin} já está equipada em {hero}. O ícone de perfil da skin também foi liberado."
      }
    },
    "profile": {
      "title": {
        "0": "Peregrino",
        "1": "Discípulo",
        "2": "Servo Fiel",
        "3": "Vigia",
        "4": "Guerreiro da Fé",
        "5": "Intercessor",
        "6": "Campeão da Fé",
        "7": "Guardião do Reino",
        "8": "Herdeiro da Glória",
        "9": "Lenda do Reino"
      },
      "frame": {
        "0": "Oliveira",
        "1": "Bronze",
        "2": "Prata",
        "3": "Aço da Vigília",
        "4": "Ouro Santo",
        "5": "Esmeralda",
        "6": "Safira",
        "7": "Ametista",
        "8": "Rubi da Glória",
        "9": "Luz Eterna"
      },
      "changeIcon": "Trocar ícone",
      "change": "TROCAR",
      "editName": "Editar nome",
      "nameUpdated": "Nome atualizado!",
      "playerId": "ID do jogador",
      "playingSince": "Jogando desde",
      "titleOf": "Título {tier} de {total} | Moldura {frame}",
      "achProgress": "Conquistas {n}/{total}",
      "achNext": "faltam {missing} para {next}",
      "achMax": "título máximo",
      "mostPlayed": "HERÓI MAIS JOGADO",
      "stat": {
        "runs": "partidas",
        "wins": "vitórias",
        "mastery": "maestria"
      },
      "playToRegister": "Jogue para registrar seu herói favorito",
      "titlesFrames": "TÍTULOS E MOLDURAS",
      "framesHint": "Toque numa moldura liberada para usá-la no seu ícone.",
      "needAch": "{count} conquistas",
      "start": "Início",
      "frameTitle": "{title} | moldura {frame}",
      "unlockFrame": "Desbloqueie esta moldura com {count} conquistas.",
      "tile": {
        "journey": "JORNADA",
        "runs": "Partidas",
        "abandoned": "{count} abandonadas",
        "wins": "Vitórias",
        "losses": "Derrotas",
        "winRate": "Taxa de vitória",
        "longestTime": "Maior tempo sobrevivido",
        "dawnMode": "Modo Amanhecer",
        "bestTime": "Melhor tempo",
        "combat": "COMBATE",
        "demonsDefeated": "Demônios derrotados",
        "sinceVersion": "Desde esta versão",
        "killRecord": "Recorde de abates",
        "inOneRun": "Em uma partida",
        "bossesDefeated": "Chefes derrotados",
        "highestLevel": "Maior nível de fé",
        "timePlayed": "Tempo jogado",
        "coinsEarned": "Moedas ganhas",
        "inRuns": "Em partidas",
        "streakSection": "CONSTÂNCIA E COLEÇÃO",
        "streakDays": "Dias em sequência",
        "playingDaily": "jogando todo dia",
        "playToStart": "Jogue hoje para começar",
        "bestStreak": "Melhor sequência",
        "daysShort": "{count} d",
        "daysPlayed": "Dias jogados",
        "inTotal": "No total",
        "currentStreak": "Sequência atual",
        "achievements": "Conquistas",
        "heroesUnlocked": "Heróis liberados"
      },
      "err": {
        "max": "Use no máximo {max} caracteres.",
        "chars": "Use só letras, números e espaços.",
        "minLetters": "Inclua pelo menos 2 letras.",
        "repeat": "Evite repetir o mesmo caractere mais de 3 vezes.",
        "reserved": "Este nome é reservado.",
        "notAllowed": "Este nome não é permitido. Escolha outro."
      },
      "pick": {
        "title": "Escolha seu ícone",
        "sub": "Heróis, demônios e chefes",
        "buyInStore": "Comprar na Loja",
        "heroHint": "Os ícones dos heróis saem com o herói; o ícone de cada skin sai ao comprar a skin na Loja.",
        "lockedHint": "Ícones bloqueados podem ser comprados na Loja.",
        "needSkin": "Compre a skin {name} na Loja ({cost} moedas) para usar este ícone.",
        "needHero": "Libere o herói {name} para usar este ícone.",
        "needIcon": "Compre este ícone na Loja por {cost} moedas."
      },
      "nameField": "Nome do personagem",
      "nameHint": "{min} a {max} caracteres. Só letras, números e espaços.",
      "welcome": {
        "title": "Bem-vindo, peregrino!",
        "sub": "Como devemos te chamar na jornada?",
        "note": "Você pode mudar o nome e o ícone quando quiser, no Perfil.",
        "placeholder": "Seu nome",
        "start": "Começar"
      }
    },
    "lib": {
      "intro": {
        "trees": {
          "title": "Planeje sua build antes da partida.",
          "body": "Cada árvore oferece três caminhos exclusivos. Depois de escolher um caminho, a Maestria correspondente pode aparecer nas escolhas seguintes. Esta tela é apenas uma prévia: não altera sua partida."
        },
        "evolutions": {
          "title": "Glossário de Evoluções de Armas.",
          "body": "Cada arma no nível 6 se une a um dom no nível 3 e revela sua Evolução Suprema na próxima Arca. Planeje sua build com antecedência. Esta tela é apenas consulta."
        },
        "heroes": {
          "title": "Conheça os heróis da fé.",
          "body": "Atributos, arma inicial, graça pessoal e maestrias. Esta tela é apenas consulta e não altera sua partida."
        },
        "build": {
          "title": "Monte sua build.",
          "live": "Veja o que falta para cada Evolução Suprema da sua partida: ✓ marca o requisito cumprido.",
          "idle": "Dom no nível 3 + arma no nível 6 = Evolução Suprema, revelada na próxima Arca."
        }
      },
      "tab": {
        "abilities": "Habilidades",
        "trees": "Árvores",
        "enemies": "Inimigos",
        "bosses": "Chefes",
        "heroes": "Heróis",
        "evolutions": "Evoluções"
      },
      "chip": {
        "all": "Todas",
        "w": "Armas",
        "p": "Dons",
        "a": "Ativas"
      },
      "hint": {
        "trees": "Toque em uma árvore para comparar os caminhos e as maestrias.",
        "evolutions": "Dom Nv 3 + arma Nv 6 = Evolução Suprema.",
        "heroes": "Toque em um herói para ver atributos, graça e maestrias.",
        "cards": "Toque em uma carta para ver os detalhes"
      },
      "viewTree": "Ver árvore de {name}",
      "viewHero": "Ver herói {name}",
      "recommended": "Recomendado: completa a Evolução Suprema de {name}",
      "tag": {
        "evolved": "EVOLUÍDA",
        "ready": "PRONTA | próxima Arca",
        "weapon": "Arma | {category}",
        "gift": "Dom | {category}",
        "active": "Ativa | {category}",
        "creatureFalseLight": "Criatura | Falsa luz",
        "demonSummoned": "Demônio | Invocado",
        "demon": "Demônio",
        "boss": "Chefe | {time}",
        "finalBoss": "Chefe final | {time}",
        "hero": "Herói | {role}",
        "mastery": "✦ MAESTRIA LENDÁRIA ✦"
      },
      "stat": {
        "maxLevel": "Nível máximo",
        "giftSlots": "Espaços de dom",
        "category": "Categoria",
        "eachLevel": "Cada nível",
        "cooldown": "Recarga",
        "health": "Vida",
        "damage": "Dano",
        "speed": "Velocidade",
        "size": "Tamanho",
        "appears": "Surge",
        "movement": "Movimento",
        "ability": "Habilidade",
        "flaskRange": "Alcance do frasco",
        "impactDamage": "Dano de impacto",
        "flaskInterval": "Intervalo do frasco",
        "poison": "Veneno",
        "faithGained": "Fé ganha",
        "pickup": "Coleta",
        "startWeapon": "Arma inicial",
        "bonus": "Bônus",
        "grace": "Graça",
        "masteryN": "Maestria M{n}",
        "mastery": "Maestria",
        "howToUnlock": "Como desbloquear",
        "arrivesAt": "Chega aos",
        "arena": "Arena",
        "summonedCreature": "Criatura invocada",
        "reward": "Recompensa",
        "count": "Qtde",
        "range": "Alcance",
        "radius": "Raio",
        "pierce": "Perfura",
        "speedShort": "Veloc.",
        "maxRange": "Alcance máx.",
        "knockback": "Empurrão",
        "pulse": "Pulso (s)",
        "slow": "Lentidão",
        "wall": "Largura",
        "distance": "Distância",
        "reach": "Alcance",
        "pull": "Puxão",
        "hold": "Prisão (s)",
        "durationSec": "Duração (s)",
        "lightOrbs": "Orbes de luz",
        "rings": "Anéis",
        "breadSalvation": "Pão (Salvação)"
      },
      "perRun": "{count} por partida",
      "stacks": "Acumula: {desc}",
      "summonedByLucifer": "Invocado por Lúcifer",
      "every70": "a cada 70 s desde 1:40",
      "atTime": "aos {time}",
      "poisonDesc": "5 de dano a cada 0,9 s por 3 s",
      "lifeGrowth": "Cresce com o tempo de partida (×(1 + tempo/200)).",
      "alreadyAtLevel": "já no nível {level}",
      "noMasteryChallenge": "Sem maestria (herói de desafio)",
      "arrivesVigil": "{time} (Vigília Eterna)",
      "lucifer": {
        "health": "{hp} (+até 35% pela sua build); uma barra para as 2 formas",
        "reward": "Desbloqueia o herói Lúcifer e a conquista A Queda do Adversário"
      },
      "formN": "{n}ª forma: {name}",
      "fromHalfLife": "(a partir de 50% da vida)",
      "boss": {
        "health": "{hp} (+até 35% pela sua build)",
        "reward": "Arca da Aliança (cartas mais raras)"
      },
      "group": {
        "w": "ARMA",
        "p": "DOM",
        "a": "ATIVA",
        "d": "DEMÔNIO",
        "b": "CHEFE",
        "h": "HERÓI",
        "creature": "CRIATURA"
      },
      "badge": {
        "health": "Vida {hp}",
        "locked": "BLOQ"
      },
      "unlock": {
        "fromStart": "Disponível desde o início",
        "ads": "{count} anúncios",
        "or": " | ou "
      },
      "tree": {
        "label": "ÁRVORE",
        "paths": "3 caminhos",
        "kindWeapon": "Arma",
        "kindGift": "Dom",
        "kindActive": "Habilidade ativa",
        "pathIconAlt": "Ícone do caminho {name}",
        "pathKicker": "CAMINHO {n} | EVOLUÇÃO",
        "awakensMastery": "DESPERTA A MAESTRIA",
        "masteryIconAlt": "Ícone de Maestria {name}",
        "unlockText": "A árvore é desbloqueada ao atingir o nível máximo ({max}) de {name}. Escolha apenas um dos três caminhos nesta partida. Depois, a carta de Maestria desse caminho volta às escolhas seguintes até ser selecionada.",
        "preview": "{category} | PRÉVIA DA ÁRVORE",
        "choosePath": "ESCOLHA SEU CAMINHO",
        "routesNote": "3 rotas | 1 escolha por partida",
        "footnote": "Esta é uma biblioteca de consulta. As melhorias são aplicadas durante a partida quando você escolhe as cartas correspondentes."
      },
      "and": " e ",
      "recommendedWith": "Recomendado: com {gift} na build, completa a Evolução Suprema",
      "detail": {
        "attacks": "Ataques",
        "about": "Sobre",
        "profile": "Perfil",
        "evolution": "Evolução",
        "noMastery": "Sem maestria",
        "challengeHero": "Herói de desafio — sem bônus de classe.",
        "story": "História",
        "skins": "Aparências",
        "tapOutsideCard": "Toque fora da carta para fechar",
        "tapOutside": "Toque fora para fechar"
      },
      "supreme": {
        "label": "Evolução Suprema",
        "body": "{name} — {desc} Requer: {gift} Nv {giftLv}+ | {weapon} Nv {weaponLv}. A Arca revela a evolução."
      }
    },
    "rank": {
      "yourBestTime": "Seu melhor tempo",
      "runsPlayed": "Partidas jogadas: {count}",
      "vigilBest": "Vigília Eterna | melhor tempo",
      "yourBestRuns": "SUAS MELHORES PARTIDAS",
      "victory": "(vitória)",
      "runLine": "{kills} abates | nível {level}",
      "playToRecord": "Jogue uma partida para registrar seus recordes.",
      "androidOnly": "O ranking mundial e as conquistas do Google Play Games ficam disponíveis no aplicativo Android.",
      "signInFail": "Não foi possível entrar agora. Tente de novo mais tarde.",
      "openFail": "Não foi possível abrir o Google Play Games.",
      "gp": {
        "vigilTime": "Ranking: Vigília Eterna - melhor tempo",
        "kills": "Ranking: Amanhecer - mais abates",
        "level": "Ranking: Amanhecer - maior nível",
        "connected": "Google Play Games conectado",
        "unavailable": "Google Play Games indisponível. Você pode entrar depois, em Ranking."
      }
    },
    "rate": {
      "title": "Está gostando do jogo?",
      "sub": "Avalie o Fé Survivor na Play Store",
      "yes": "Avaliar",
      "hint": "Toque em uma estrela para avaliar na Play Store",
      "ariaGroup": "Avaliação"
    },
    "stats": {
      "damage": "Dano",
      "attackSpeed": "Vel. de ataque",
      "moveSpeed": "Vel. de movimento",
      "attackRange": "Alcance de ataque",
      "pickupRange": "Alcance de coleta",
      "maxSalvation": "Salvação máx.",
      "block": "Bloqueio",
      "crit": "Crítico",
      "faithGained": "Fé ganha",
      "damageReduction": "Redução de dano",
      "attackArea": "Área dos ataques",
      "effectDuration": "Duração dos efeitos",
      "extraUnits": "Unidades extras",
      "luck": "Sorte",
      "coinsAtEnd": "Moedas ao fim",
      "demonHealth": "Vida/aparição demoníaca",
      "demonSpeed": "Velocidade demoníaca",
      "resurrection": "Ressurreição",
      "short": {
        "damage": "Dano",
        "attackSpeed": "Vel. ataque",
        "moveSpeed": "Vel. movimento",
        "attackRange": "Alcance de ataque"
      },
      "reviveUsed": "Usada",
      "reviveAvailable": "Disponível",
      "characterStatus": "Status do personagem",
      "heading": "STATUS"
    },
    "runes": {
      "sharpen": {
        "name": "Afiar a Espada",
        "desc": "+5% de dano"
      },
      "vigor": {
        "name": "Vigor da Fé",
        "desc": "+1 de Salvação máxima"
      },
      "feet": {
        "name": "Pés Ligeiros",
        "desc": "+3% de velocidade"
      },
      "discern": {
        "name": "Discernimento",
        "desc": "+5% de Fé ganha"
      },
      "greed": {
        "name": "Generosidade",
        "desc": "+10% de moedas"
      },
      "area": {
        "name": "Alcance da Luz",
        "desc": "+4% de área das armas"
      },
      "skin": {
        "name": "Pele de Ferro",
        "desc": "−1 de dano recebido (mín. 1)"
      },
      "crit": {
        "name": "Golpe Certeiro",
        "desc": "+2% de chance de crítico"
      },
      "magnet": {
        "name": "Ímã da Graça",
        "desc": "+17% de alcance de coleta"
      },
      "k_blade": {
        "name": "Lâmina Ardente",
        "desc": "+10% de dano em todas as armas."
      },
      "k_crit": {
        "name": "Olho Sagrado",
        "desc": "+6% de chance de crítico. Críticos causam 2,5× de dano, em vez de 2×."
      },
      "k_wrath": {
        "name": "Fúria do Justo",
        "desc": "Ao abater um inimigo, causa +15% de dano por 2 s."
      },
      "a1_exec": {
        "name": "Julgamento",
        "desc": "+20% de dano contra inimigos com menos de 30% de vida."
      },
      "a1_tempo": {
        "name": "Cadência Sagrada",
        "desc": "Suas armas disparam 8% mais rápido."
      },
      "a2_area": {
        "name": "Alcance da Luz",
        "desc": "+10% de área e alcance das armas."
      },
      "a2_kb": {
        "name": "Impacto Divino",
        "desc": "Golpes empurram os inimigos 40% mais longe."
      },
      "a3_sede": {
        "name": "Sede de Justiça",
        "desc": "Cada abate restaura 1 de Salvação (máximo de 4 por segundo)."
      },
      "a3_guil": {
        "name": "Juízo Súbito",
        "desc": "Inimigos com menos de 20% de vida têm 5% de chance de cair na hora. Não afeta chefes."
      },
      "k_fort": {
        "name": "Fortaleza da Fé",
        "desc": "+20% da Salvação base do herói."
      },
      "k_thorn": {
        "name": "Coroa de Espinhos",
        "desc": "Ao ser atingido, reflete 4 de dano nos inimigos próximos."
      },
      "k_mercy": {
        "name": "Misericórdia",
        "desc": "Recupera 10 de Salvação a cada 8 s."
      },
      "d1_block": {
        "name": "Couraça de Fé",
        "desc": "+7% de chance de bloquear golpes."
      },
      "d1_dr": {
        "name": "Pele de Ferro",
        "desc": "−3 de dano recebido (mínimo 40% do golpe)."
      },
      "d2_refuge": {
        "name": "Refúgio",
        "desc": "Depois de ser atingido, fica invulnerável por 1,0 s (em vez de 0,8 s)."
      },
      "d2_vigor": {
        "name": "Vigor da Fé",
        "desc": "+15% da Salvação base do herói."
      },
      "d3_divine": {
        "name": "Escudo Divino",
        "desc": "A cada 30 s, fica invulnerável por 2 s."
      },
      "d3_aura": {
        "name": "Aura Sagrada",
        "desc": "Inimigos próximos perdem 2 de vida por segundo."
      },
      "k_ascend": {
        "name": "Ascensão",
        "desc": "+8% de velocidade de movimento."
      },
      "k_grace": {
        "name": "Graça Abundante",
        "desc": "+10% de Fé ganha e +10% de moedas."
      },
      "k_pilgrim": {
        "name": "Peregrino",
        "desc": "+3% de velocidade e +20% de alcance de coleta."
      },
      "u1_magnet": {
        "name": "Ímã da Graça",
        "desc": "+15% de alcance de coleta."
      },
      "u1_wisdom": {
        "name": "Sabedoria",
        "desc": "+10% de Fé ganha."
      },
      "u2_tithe": {
        "name": "Dízimo",
        "desc": "+20% de moedas ao fim da partida."
      },
      "u2_swift": {
        "name": "Passos Leves",
        "desc": "+6% de velocidade de movimento."
      },
      "u3_acc": {
        "name": "Juízo Acumulado",
        "desc": "A cada 20 abates, o próximo golpe causa 50% a mais."
      },
      "u3_harvest": {
        "name": "Colheita",
        "desc": "3% de chance de cada abate render 1 moeda extra (limite de 30 moedas-base por partida)."
      },
      "branch": {
        "def": "Defesa",
        "util": "Utilidade"
      },
      "tier": {
        "key": "Pedra-chave",
        "t1": "Nível 1",
        "t2": "Nível 2",
        "t3": "Nível 3"
      },
      "choiceControl": {
        "title": "CONTROLE DAS BÊNÇÃOS",
        "sub": "Aprimoramentos permanentes do ramo Utilidade | cada nível concede +1 uso por partida.",
        "skipDesc": "Encerra esta escolha sem selecionar uma bênção e concede um pouco de XP.",
        "uses": "{uses}/{max} usos"
      },
      "chosen": "Runas escolhidas",
      "intro": "Cada ramo tem uma pedra-chave e três níveis. Você escolhe uma runa por degrau; cada nível só abre depois do anterior. Trocar uma runa custa de novo.",
      "chosenShort": "escolhidas",
      "lockedLower": "bloqueado",
      "respec": "Refazer ramo | {cost}",
      "hint": "Toque em uma runa para ver o efeito, o custo e o que ela exige.",
      "status": {
        "equipped": "Equipada neste ramo.",
        "needsKeystone": "Exige a pedra-chave do ramo {branch}.",
        "needsPrevious": "Exige {count} escolhas anteriores do ramo {branch}.",
        "replaces": "Substitui a runa atual deste nível: {name}.",
        "available": "Disponível."
      },
      "button": {
        "equipped": "Equipada ✓",
        "locked": "Bloqueada",
        "swap": "Trocar | {cost}",
        "pick": "Escolher | {cost}"
      },
      "err": {
        "tierLocked": "Esse nível ainda está bloqueado.",
        "needCoins": "Faltam {missing} moedas para essa runa.",
        "respecCost": "Refazer o ramo custa {cost} moedas."
      },
      "picked": "{name} escolhida!",
      "respecConfirm": "Toque de novo em \"Refazer ramo\" para confirmar.",
      "respecDone": "Ramo {branch} refeito."
    },
    "achievements": {
      "popup": {
        "default": "TESTEMUNHO ALCANÇADO"
      }
    },
    "quit": {
      "title": "Sair da partida?",
      "body": "Você guarda as {coins} moedas ganhas, mas perde o progresso desta partida.",
      "yes": "Sim, sair",
      "no": "Continuar jogando",
      "loseCoins": "Perder as moedas?"
    },
    "worlds": {
      "freeUnlock": "DESBLOQUEIO GRATUITO: Conquiste \"{achievement}\" derrotando {boss}.",
      "orBuy": "Ou compre por {price}.",
      "long": {
        "0": "O campo de batalha onde tudo começa. Chuva, trovoadas e as ruínas de um acampamento.",
        "1": "Sol baixo, sombras longas e tempestades de areia que empurram tudo. Escorpiões de Sur atacam em investidas. Inimigos 12% mais rápidos e 10% mais frequentes. +25% de moedas.",
        "2": "Escuridão: você só enxerga perto da sua luz, e as Sombras Rastejantes só sofrem dano pleno quando iluminadas. Menorá, Jarros e Fogo iluminam mais. Inimigos com 30% mais vida e 20% mais frequentes. +60% de moedas."
      }
    },
    "daily": {
      "today": "Hoje | {date}",
      "hero": "Herói: {name}",
      "world": "Mundo: {name}",
      "bestToday": "Melhor pontuação de hoje",
      "streakLine": "Sequência: {streak} dia(s) | Bônus: {bonus}",
      "claimed": "já recebido hoje",
      "bonusRule": "{base} moedas (+{win} na vitória) + {step} por dia de sequência",
      "nextIn": "Próximo desafio em",
      "playAgain": "Jogar de novo",
      "start": "Começar desafio",
      "bonusLine": "Bônus | sequência {streak}"
    },
    "actives": {
      "invincible": "{name}: {seconds} s invencível",
      "slotToast": "{name} | {control} {n}",
      "stasis": "O tempo está parado: você não pode se mover nem usar habilidades.",
      "tip": "{name} | Nv {level} | ativa, {control} {n}",
      "shepherdHeal": "Cura {pct}% da Salvação.",
      "refuge": "Invencível por {seconds} s.",
      "sunstop": "Invulnerável e imóvel por {seconds} s. Suas armas continuam atirando."
    },
    "billing": {
      "appOnly": "As compras só funcionam no aplicativo instalado.",
      "notCompleted": "Compra não concluída [{error}]",
      "cancelled": "Compra cancelada.",
      "failed": "Não foi possível concluir a compra. Tente de novo.",
      "busy": "Aguarde a operação anterior terminar.",
      "restored": "Compras restauradas!",
      "queryFail": "Não foi possível consultar a Google Play agora. Verifique a conexão e tente de novo.",
      "alreadyActive": "Suas compras já estão ativas neste aparelho.",
      "none": "Nenhuma compra encontrada nesta conta.",
      "verifyFail": "Não foi possível verificar suas compras agora."
    },
    "help": {
      "keys": {
        "move": {
          "title": "Mover",
          "alt": "ou setas"
        },
        "aim": {
          "body": "Automático: as armas acertam o demônio mais próximo.",
          "note": "Para mirar com o mouse, ative o modo Manual em Configurações e clique."
        },
        "active": {
          "title": "Habilidade ativa",
          "note": "usa a habilidade selecionada | {keys} trocam"
        },
        "space": "Espaço",
        "bless": {
          "title": "Escolher bênção",
          "note": "ou clique na carta | Banir remove uma opção desta partida e Pular continua sem escolher; ambos têm usos limitados."
        }
      },
      "aim": {
        "title": "Mirar e atacar"
      },
      "pause": "Pausar",
      "touch": {
        "move": {
          "body": "Arraste o dedo no {side} da tela."
        },
        "aim": {
          "title": "Mirar e atirar",
          "body": "Arraste no {side}: a arma mira e atira para onde você arrasta. Um toque atira para a frente.",
          "note": "Em Configurações, o Ataque pode ser Automático (toque em qualquer lugar para mover)."
        },
        "acts": {
          "title": "Habilidades ativas",
          "body": "Toque nos botões grandes {side} da tela, perto do polegar."
        },
        "bless": {
          "title": "Bênçãos",
          "body": "A cada nível, toque na carta que quiser. Use Banir para remover uma opção desta partida ou Pular para continuar sem escolher; ambos têm usos limitados."
        },
        "pause": {
          "body": "Botão {key} no canto superior ou o botão Voltar do Android."
        }
      },
      "objective": {
        "label": "Objetivo:",
        "body": "resista até o amanhecer (ou, na Vigília Eterna, sobreviva o máximo que puder). Sobreviva 10 minutos de noite, derrote demônios para ganhar Fé, escolha uma bênção a cada nível e vença os chefes para ganhar a Arca da Aliança."
      },
      "gotIt": "Entendi!",
      "side": {
        "right": "lado direito",
        "left": "lado esquerdo"
      },
      "at": {
        "left": "à esquerda",
        "right": "à direita"
      },
      "joystick": {
        "fixed": "O joystick fica sempre no mesmo lugar: comece o toque nele.",
        "floating": "O joystick aparece onde você toca."
      }
    },
    "dawn": {
      "title": "AMANHECEU",
      "line1": "O choro pode durar uma noite,",
      "line2": "mas a alegria vem pela manhã. Salmos 30:5"
    },
    "pause": {
      "title": "Em oração",
      "sub": "Jogo pausado",
      "menu": "Menu",
      "soundOn": "Som: ligado",
      "soundOff": "Som: desligado"
    },
    "rarity": {
      "common": "Comum",
      "uncommon": "Incomum",
      "rare": "Rara",
      "legendary": "Lendária"
    },
    "prep": {
      "world": "Mundo",
      "buyWorld": "Comprar {name} | {price}",
      "startsWith": "Inicia com:"
    },
    "skins": {
      "appearanceLabel": "APARÊNCIA",
      "storyOf": "HISTÓRIA DE {name}",
      "storySoon": "A história deste herói chega em breve.",
      "reference": "Referência",
      "titleLib": "Aparências de {name}",
      "title": "Aparência de {name}"
    },
    "tutorial": {
      "step": "Dica {step}/{total}",
      "skip": "Pular tutorial",
      "gotIt": "Entendi",
      "welcome": {
        "title": "Bem-vindo, {name}!",
        "text": "Você é um herói da fé e acabou de chegar ao campo de batalha. Sua arma ataca sozinha o demônio mais próximo: você só precisa se mover e sobreviver."
      },
      "moveTouch": "Arraste o dedo pela tela para andar",
      "moveKeys": "Use W A S D ou as setas para andar",
      "salvation": {
        "title": "Salvação (sua vida)",
        "text": "Esta é a sua barra de Salvação. Cada golpe de um demônio a reduz. Se ela chegar a zero, a fé fraqueja e a partida termina."
      },
      "demons": {
        "title": "Demônios!",
        "text": "Eles vão perseguir você sem parar. Continue se movendo para não ser cercado: sua arma já atira neles automaticamente."
      },
      "crystal": {
        "title": "Cristal de Fé",
        "text": "Todo demônio derrotado deixa um cristal de Fé. Chegue perto para coletar: ele enche a sua barra de Fé."
      },
      "levelUp": {
        "title": "Você subiu de nível!",
        "text": "A cada nível você escolhe 1 entre 3 bênçãos: armas, dons ou habilidades. Cartas mais raras são mais fortes. Escolha uma para continuar."
      },
      "boss": {
        "title": "Um chefe apareceu!",
        "text": "Chefes são demônios gigantes, muito mais fortes que os comuns. A vida dele aparece na barra lá em cima. Enquanto ele estiver vivo, você fica preso na arena: desvie dos ataques e continue atirando."
      },
      "dawn": {
        "title": "O amanhecer",
        "button": "Ver o amanhecer",
        "text": "Este é o relógio da noite. Se você resistir até 10:00, o sol nasce, a luz destrói todos os demônios e você vence a partida. Vamos ver como é!"
      },
      "hint": {
        "faithBar": "A barra de FÉ enche! Colete mais cristais para subir de nível.",
        "rack": "Suas armas e dons ficam guardados aqui."
      },
      "done": {
        "title": "Tutorial concluído!",
        "button": "Ir para o menu",
        "text": "Agora você conhece o básico: sobreviva, colete Fé, escolha bênçãos, derrote os chefes e resista até o amanhecer. Nada desta partida foi salvo. Boa jornada!"
      },
      "paused": {
        "title": "Tutorial pausado",
        "text": "Respire fundo. Quando estiver pronto, continue de onde parou."
      }
    },
    "share": {
      "title": {
        "interrupted": "JORNADA INTERROMPIDA",
        "victory": "VITÓRIA NA FÉ!",
        "vigilEnded": "VIGÍLIA ENCERRADA",
        "defeat": "A FÉ FRAQUEJOU"
      },
      "sub": {
        "interrupted": "Cheguei a {time} nesta jornada.",
        "victory": "Sobrevivi à noite inteira e derrotei {kills} demônios. Amanheceu!"
      },
      "fellTo": "Caí para {enemy} aos {time}.",
      "heldOutVigil": "Resisti por {time} na vigília.",
      "shortOfDawn": "Faltaram {time} para o amanhecer.",
      "against": " contra {enemy}",
      "text": {
        "win": "Sobrevivi até o amanhecer no Fé Survivor com {hero}! {kills} derrotados, nível de fé {level}.",
        "interrupted": "Cheguei a {time} no Fé Survivor com {hero}, nível de fé {level}.",
        "defeat": "Resisti {time}{who} no Fé Survivor com {hero} (nível de fé {level}). Você aguenta mais?",
        "cta": "Resista às trevas até o amanhecer! Baixe grátis na Play Store:"
      },
      "card": {
        "subtitle": "ROGUELIKE BÍBLICO",
        "weapons": "ARMAS",
        "gifts": "DONS",
        "actives": "ATIVAS",
        "none": "Nenhum",
        "line1": "Resista às trevas até o amanhecer!",
        "line2": "Baixe grátis na Play Store e prove sua fé:"
      },
      "copiedCaption": "Texto copiado! Cole na legenda da imagem.",
      "copied": "Texto copiado!",
      "copyFail": "Não foi possível copiar.",
      "imageAlt": "Imagem da run",
      "ready": "Sua imagem está pronta. Use os botões abaixo para enviá-la.",
      "send": "Compartilhar",
      "saveImage": "Salvar imagem",
      "copyText": "Copiar texto",
      "unavailable": "Compartilhar não está disponível neste aparelho. Copie o texto.",
      "imageFail": "Não foi possível gerar a imagem."
    },
    "cloud": {
      "signIn": "Entre no Google Play Games e tente de novo.",
      "checkConnection": "Verifique a conexão e tente de novo.",
      "accessFail": "Não foi possível acessar o backup. {reason}",
      "moreProgress": "Há um backup na nuvem com mais progresso. Veja em Configurações > Conta.",
      "label": "Fé Survivor | {runs} partidas",
      "saved": "Backup salvo na nuvem!",
      "saveFail": "Não foi possível salvar o backup. {reason}",
      "none": "Nenhum backup encontrado nesta conta do Google Play Games.",
      "unreadable": "O backup da nuvem está ilegível. Salve um novo backup.",
      "restoreTitle": "Restaurar o backup?",
      "restoreBody": "Backup de {date}: {runs} partidas, melhor tempo {best}, {coins} moedas.{br}Este aparelho: {localRuns} partidas, melhor tempo {localBest}.{br}O progresso deste aparelho será substituído.",
      "restoreBtn": "Restaurar",
      "restoreFail": "Não foi possível restaurar o backup agora. Tente de novo.",
      "found": "Backup na nuvem encontrado! Restaure em Configurações > Conta."
    },
    "xmas": {
      "ended": "Encerrado",
      "endsInHours": "Termina em {hours} h",
      "endsIn": {
        "one": "Termina em {days} dia e {hours} h",
        "other": "Termina em {days} dias e {hours} h"
      },
      "dateRange": "{start} a {end}",
      "play": "Jogar em Belém",
      "questClaimed": "Concluída{br}+{reward} ouro resgatado",
      "questProgress": "{p}/{goal}{br}+{reward} ouro",
      "note": "Total das missões: {total} moedas de ouro. As skins natalinas (200 ouro cada) ficam na aba Aparência de cada herói e são suas para sempre."
    },
    "lucifer": {
      "bossName": "Lúcifer · {form}",
      "banner": {
        "name": "LÚCIFER",
        "light": "O ANJO DE LUZ",
        "fallen": "O ANJO CAÍDO"
      },
      "end": {
        "title": "LÚCIFER DERROTADO!",
        "body": "A Vigília Eterna chegou ao fim.{br}“Eu vi Satanás cair do céu como um relâmpago.” {ref}",
        "ref": "Lucas 10:18"
      },
      "unlock": {
        "name": "Lúcifer",
        "body": "Você venceu o confronto final da Vigília Eterna. Lúcifer agora está disponível como herói jogável!",
        "hint": "Escolha-o na seleção de heróis."
      },
      "quest": "Derrote Lúcifer na Vigília Eterna (30:00)"
    },
    "bridge": {
      "adBusy": "Aguarde o anúncio atual terminar.",
      "adTimeout": "O anúncio demorou demais para carregar. Verifique a internet e tente de novo.",
      "adWatchFull": "Assista o anúncio até o fim para receber a recompensa.",
      "adNoFill": "Sem anúncio disponível agora{code}. Tente de novo em instantes.",
      "adShowFail": "Não foi possível exibir o anúncio{code}.",
      "adInitFail": "Falha ao iniciar anúncios{code}.",
      "purchaseNoToken": "compra sem token"
    },
    "toasts": {
      "getReady": "Prepare-se…",
      "blizzard": "Nevasca!",
      "royalDecree": "Decreto Real!",
      "lightCorrupts": "A luz se corrompe…",
      "newPath": "Novo caminho: {name}",
      "wallsFall": "As muralhas caem!",
      "starGift": "A estrela traz um presente!",
      "giftNamed": "{name}!",
      "fallen": "A luz se apaga: Anjo Caído!",
      "rise": "Redenção: Anjo de Luz!",
      "rapture": "O Espírito do Senhor arrebata você!"
    },
    "powerHud": {
      "canto": "Canto",
      "decree": "Decreto",
      "march": "Marcha",
      "gift": "Presente: {name}",
      "rapture": "Arrebatamento"
    },
    "gifts": {
      "gold": "Ouro",
      "incense": "Incenso",
      "myrrh": "Mirra"
    }
  }
});
