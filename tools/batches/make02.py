import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),".."))
from i18n_batch import *
R('''          const bt = btn(L.nativeName.toUpperCase(), () => {
            if (L.current) return;
            I.setLocale(L.code);
            again();
          });''','''          const bt = btn(L.nativeName.toUpperCase(), () => {
            if (L.current) return;
            /* setLocale grava a preferência (chave própria, fora do save). As tabelas de texto do motor são
               montadas no carregamento; por isso a tela recarrega para aplicar o idioma em todo o jogo. */
            if (!I.setLocale(L.code)) return;
            persist();
            window.location.reload();
          });''')
for k,pt,en in [("audio","Áudio","Audio"),("video","Vídeo","Video"),("controls","Controles","Controls"),("access","Acessibilidade","Accessibility"),("about","Sobre","About"),("account","Conta","Account")]:
    R('["%s", "%s"]'%(k,pt),'["%s", tx("settings.tabs.%s")]'%(k,k)); T("settings.tabs."+k,pt,en)
R('["lang", "Idioma"]','["lang", tx("settings.tabs.language")]')
S("Música","settings.audio.music","Music")
S("ALTA","settings.video.quality.high.name","HIGH"); S("Visual completo. Reduz sozinha se o aparelho engasgar.","settings.video.quality.high.desc","Full visuals. Lowers itself if the device struggles.")
S("MÉDIA","settings.video.quality.medium.name","MEDIUM"); S("Menos partículas, sombras suaves e névoa mais leve.","settings.video.quality.medium.desc","Fewer particles, softer shadows and lighter fog.")
S("ECONOMIA","settings.video.quality.saver.name","SAVER"); S("Mais desempenho e bateria: sem brilhos aditivos e com contornos simples.","settings.video.quality.saver.desc","Better performance and battery life: no additive glow and simple outlines.")
S("Qualidade gráfica","settings.video.quality.title","Graphics quality")
S("PADRÃO","settings.video.readability.standard.name","STANDARD"); S("Efeitos das suas armas com opacidade normal.","settings.video.readability.standard.desc","Your weapon effects at normal opacity.")
S("REFORÇADA","settings.video.readability.enhanced.name","ENHANCED"); S("Com muitos inimigos, seus efeitos de área ficam mais transparentes e o contorno dos inimigos aparece por cima deles.","settings.video.readability.enhanced.desc","With many enemies, your area effects turn more transparent and enemy outlines are drawn on top of them.")
S("Legibilidade do combate","settings.video.readability.title","Combat readability")
def TG(pt_l,pt_d,key,en_l,en_d):
    R('"%s<small>%s</small>"'%(pt_l,pt_d),'tx("%s.label") + "<small>" + tx("%s.desc") + "</small>"'%(key,key))
    T(key+".label",pt_l,en_l); T(key+".desc",pt_d,en_d)
TG("Mostrar hitboxes","Círculos de colisão: inimigos (branco), tiros inimigos (laranja) e herói (verde)","settings.video.hitbox","Show hitboxes","Collision circles: enemies (white), enemy shots (orange) and hero (green)")
TG("Efeitos visuais","Tremor, neblina, flashes e partículas","settings.video.fx","Visual effects","Screen shake, fog, flashes and particles")
R('"<span>Neblina<small>" +','"<span>" + tx("settings.video.fog.label") + "<small>" +'); T("settings.video.fog.label","Neblina","Fog")
S("Mínimo 30% (chefe e Hora Final)","settings.video.fog.descOn","Minimum 30% (boss and Final Hour)")
S("Ative Efeitos visuais para ajustar","settings.video.fog.descOff","Turn on Visual effects to adjust")
S("Limite de FPS","settings.video.fps.title","FPS limit"); S("Ajuda em celulares e PCs fracos","settings.video.fps.desc","Helps on weaker phones and PCs")
S("SEM LIMITE","settings.video.fps.noLimit","NO LIMIT")
TG("Mostrar FPS","Contador de quadros por segundo na tela de jogo","settings.video.showFps","Show FPS","Frames-per-second counter on the game screen")
R('" (vale para telas de toque)"','tx("settings.controls.touchOnly")'); T("settings.controls.touchOnly"," (vale para telas de toque)"," (applies to touchscreens)")
S("Ataque","settings.controls.attack.title","Attack")
S("Manual: um lado move, o outro mira e atira","settings.controls.attack.descTouch","Manual: one side moves, the other aims and fires")
S("Manual: mire com o mouse e clique (segure para repetir)","settings.controls.attack.descMouse","Manual: aim with the mouse and click (hold to repeat)")
S("Joystick","settings.controls.joystick.title","Joystick")
S("Flutuante aparece onde você toca. Fixo fica sempre no mesmo lugar.","settings.controls.joystick.desc","Floating appears where you touch. Fixed always stays in the same place.")
S("FIXO","settings.controls.joystick.fixed","FIXED"); S("FLUTUANTE","settings.controls.joystick.floating","FLOATING")
S("Lado do joystick","settings.controls.joystickSide.title","Joystick side")
S("Esquerda: move na esquerda, mira na direita. Direita inverte os lados (e os botões de habilidade).","settings.controls.joystickSide.desc","Left: moves on the left, aims on the right. Right swaps the sides (and the ability buttons).")
S("DIREITA","settings.controls.joystickSide.right","RIGHT"); S("ESQUERDA","settings.controls.joystickSide.left","LEFT")
TG("Vibração","Dano, habilidades e avisos no celular","settings.controls.vibration","Vibration","Damage, abilities and alerts on your phone")
R('["FRACA", "NORMAL", "FORTE"]','[tx("settings.controls.vibrationLevel.low"), tx("settings.controls.vibrationLevel.normal"), tx("settings.controls.vibrationLevel.strong")]')
T("settings.controls.vibrationLevel.low","FRACA","LIGHT");T("settings.controls.vibrationLevel.normal","NORMAL","NORMAL");T("settings.controls.vibrationLevel.strong","FORTE","STRONG")
S("Intensidade da vibração","settings.controls.vibrationStrength.title","Vibration strength"); S("Duração dos toques de vibração.","settings.controls.vibrationStrength.desc","Length of the vibration pulses.")
TG("Pausa automática","Pausa a partida ao sair do jogo ou trocar de app","settings.access.autoPause","Auto-pause","Pauses the run when you leave the game or switch apps")
S("Tutorial","settings.access.tutorial.title","Tutorial"); S("Reveja a partida de introdução. Nada é salvo.","settings.access.tutorial.desc","Replay the intro run. Nothing is saved.")
S("JOGAR","settings.common.play","PLAY")
S("Como jogar","settings.access.howToPlay.title","How to play"); S("Controles e objetivo","settings.access.howToPlay.desc","Controls and objective")
S("ABRIR","settings.common.open","OPEN")
TG("Fonte sem serifa","Troca a fonte do jogo pela Inter, sans-serif mais legível em textos pequenos","settings.access.sansFont","Sans-serif font","Switches the game font to Inter, a sans-serif that is easier to read at small sizes")
R('row("Idioma", "", btn("PORTUGUÊS (BR)"','row(tx("settings.tabs.language"), "", btn("PORTUGUÊS (BR)"')
S("Documentos","settings.about.documents","Documents")
S("Termos de Serviço","settings.about.terms.title","Terms of Service"); S("Termos de Serviço em breve.","settings.about.terms.soon","Terms of Service coming soon.")
S("Política de privacidade","settings.about.privacy","Privacy Policy")
S("Ajuda e avaliação","settings.about.helpHeading","Help and rating")
S("Avaliar o jogo","settings.about.rate.title","Rate the game"); S("Sua avaliação na Play Store ajuda muito","settings.about.rate.desc","Your Play Store rating helps a lot"); S("AVALIAR","settings.about.rate.button","RATE")
S("Suporte ou feedback","settings.about.support.title","Support or feedback"); S("Fale com a gente por e-mail","settings.about.support.desc","Contact us by email"); S("ENVIAR","settings.about.support.button","SEND")
S("Redes sociais","settings.about.social","Social media")
R('notify(SOCIAL_LABEL[k] + ": link em breve.", "warn")','notify(tx("settings.about.socialSoon", { name: SOCIAL_LABEL[k] }), "warn")'); T("settings.about.socialSoon","{name}: link em breve.","{name}: link coming soon.")
R('hdg("Conta")','hdg(tx("settings.tabs.account"))')
S("Versão do app","settings.account.appVersion","App version")
S("ID do jogador","settings.account.playerId.title","Player ID"); S("Informe este ID ao falar com o suporte. Toque para copiar.","settings.account.playerId.desc","Give this ID when contacting support. Tap to copy."); S("ID copiado!","settings.account.playerId.copied","ID copied!")
S("Backup na nuvem","settings.account.cloud.heading","Cloud backup")
S("Disponível apenas no aplicativo instalado.","settings.common.appOnly","Available only in the installed app.")
R('''"Google Play Games: " +
            (window.FePGS && FePGS.signed ? "conectado" : "não conectado") +
            ". " +
            (save.set.cloudAt
              ? "Último backup: " + cloudDate(save.set.cloudAt) + "."
              : "Nenhum backup feito neste aparelho.");''','''tx("settings.account.cloud.status", {
              state: window.FePGS && FePGS.signed ? tx("settings.account.cloud.connected") : tx("settings.account.cloud.disconnected"),
              backup: save.set.cloudAt
                ? tx("settings.account.cloud.lastBackup", { date: cloudDate(save.set.cloudAt) })
                : tx("settings.account.cloud.noBackup"),
            });''')
T("settings.account.cloud.status","Google Play Games: {state}. {backup}","Google Play Games: {state}. {backup}")
T("settings.account.cloud.connected","conectado","connected");T("settings.account.cloud.disconnected","não conectado","not connected")
T("settings.account.cloud.lastBackup","Último backup: {date}.","Last backup: {date}.");T("settings.account.cloud.noBackup","Nenhum backup feito neste aparelho.","No backup made on this device.")
S("Salvar na nuvem","settings.account.cloud.save.title","Save to cloud"); S("SALVAR","settings.account.cloud.save.button","SAVE"); S("SALVANDO…","settings.account.cloud.save.busy","SAVING…")
S("Restaurar da nuvem","settings.account.cloud.restore.title","Restore from cloud")
S("Substitui o progresso deste aparelho pelo backup. As compras são mantidas.","settings.account.cloud.restore.desc","Replaces this device's progress with the backup. Purchases are kept.")
S("RESTAURAR","settings.common.restore","RESTORE"); S("BUSCANDO…","settings.account.cloud.restore.busy","SEARCHING…")
TG("Backup automático","Salva sozinho ao fim de cada partida","settings.account.cloud.auto","Auto backup","Saves on its own at the end of each run")
S("Compras","settings.account.purchases.heading","Purchases"); S("Restaurar compras","settings.account.purchases.restoreTitle","Restore purchases")
R('"Recupere \\"Remover anúncios\\" e pacotes comprados nesta conta Google."','tx("settings.account.purchases.restoreDesc")'); T("settings.account.purchases.restoreDesc",'Recupere "Remover anúncios" e pacotes comprados nesta conta Google.','Recover "Remove ads" and coin packs bought with this Google account.')
S("VERIFICANDO…","settings.account.purchases.restoreBusy","CHECKING…")
S("Dados","settings.account.data.heading","Data"); S("APAGAR","settings.account.data.delete","DELETE"); S("TOQUE DE NOVO","settings.account.data.confirm","TAP AGAIN")
S("Apagar progresso","settings.account.data.deleteTitle","Delete progress"); S("Remove o progresso deste aparelho. As compras são mantidas.","settings.account.data.deleteDesc","Removes this device's progress. Purchases are kept.")
R('id="mShop">Tesouros do Reino</button><button class="mb" id="mAch">Testemunhos</button><button class="mb" id="mRank">Ranking</button>','id="mShop">\' + tx("menu.shop") + \'</button><button class="mb" id="mAch">\' + tx("menu.achievements") + \'</button><button class="mb" id="mRank">\' + tx("menu.ranking") + \'</button>')
S("Tesouros do Reino","menu.shop","Treasures of the Kingdom"); S("Testemunhos","menu.achievements","Testimonies"); S("Ranking","menu.ranking","Leaderboard")
finish("02-configuracoes")
