import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),".."))
from i18n_batch import *
R('u.step.textContent = o.step ? "Dica " + o.step + "/" + TOTAL : "";','u.step.textContent = o.step ? i18t("tutorial.step", { step: o.step, total: TOTAL }) : "";')
R('u.skip.textContent = "Pular tutorial";','u.skip.textContent = i18t("tutorial.skip");')
T("tutorial.step","Dica {step}/{total}","Tip {step}/{total}");T("tutorial.skip","Pular tutorial","Skip tutorial")
R('''        title: "Bem-vindo, " + G.hero.name + "!",
        btn: "Entendi",
        text: "Você é um herói da fé e acabou de chegar ao campo de batalha. Sua arma ataca sozinha o demônio mais próximo: você só precisa se mover e sobreviver.",''','''        title: i18t("tutorial.welcome.title", { name: G.hero.name }),
        btn: i18t("tutorial.gotIt"),
        text: i18t("tutorial.welcome.text"),''')
R('''              ? "Arraste o dedo pela tela para andar"
              : "Use W A S D ou as setas para andar",''','''              ? i18t("tutorial.moveTouch")
              : i18t("tutorial.moveKeys"),''')
R('''        title: "Salvação (sua vida)",
        btn: "Entendi",
        text: "Esta é a sua barra de Salvação. Cada golpe de um demônio a reduz. Se ela chegar a zero, a fé fraqueja e a partida termina.",''','''        title: i18t("tutorial.salvation.title"),
        btn: i18t("tutorial.gotIt"),
        text: i18t("tutorial.salvation.text"),''')
R('''        title: "Demônios!",
        btn: "Entendi",
        text: "Eles vão perseguir você sem parar. Continue se movendo para não ser cercado: sua arma já atira neles automaticamente.",''','''        title: i18t("tutorial.demons.title"),
        btn: i18t("tutorial.gotIt"),
        text: i18t("tutorial.demons.text"),''')
R('''        title: "Cristal de Fé",
        btn: "Entendi",
        text: "Todo demônio derrotado deixa um cristal de Fé. Chegue perto para coletar: ele enche a sua barra de Fé.",''','''        title: i18t("tutorial.crystal.title"),
        btn: i18t("tutorial.gotIt"),
        text: i18t("tutorial.crystal.text"),''')
R('''        title: "Você subiu de nível!",
        btn: "Entendi",
        pos: "top",
        text: "A cada nível você escolhe 1 entre 3 bênçãos: armas, dons ou habilidades. Cartas mais raras são mais fortes. Escolha uma para continuar.",''','''        title: i18t("tutorial.levelUp.title"),
        btn: i18t("tutorial.gotIt"),
        pos: "top",
        text: i18t("tutorial.levelUp.text"),''')
R('''        title: "Um chefe apareceu!",
        btn: "Entendi",
        text: "Chefes são demônios gigantes, muito mais fortes que os comuns. A vida dele aparece na barra lá em cima. Enquanto ele estiver vivo, você fica preso na arena: desvie dos ataques e continue atirando.",''','''        title: i18t("tutorial.boss.title"),
        btn: i18t("tutorial.gotIt"),
        text: i18t("tutorial.boss.text"),''')
R('''        title: "O amanhecer",
        btn: "Ver o amanhecer",
        text: "Este é o relógio da noite. Se você resistir até 10:00, o sol nasce, a luz destrói todos os demônios e você vence a partida. Vamos ver como é!",''','''        title: i18t("tutorial.dawn.title"),
        btn: i18t("tutorial.dawn.button"),
        text: i18t("tutorial.dawn.text"),''')
R('"A barra de FÉ enche! Colete mais cristais para subir de nível.",','i18t("tutorial.hint.faithBar"),')
R('hint("Suas armas e dons ficam guardados aqui.", 5000, "#rack");','hint(i18t("tutorial.hint.rack"), 5000, "#rack");')
R('''        title: "Tutorial concluído!",
        btn: "Ir para o menu",''','''        title: i18t("tutorial.done.title"),
        btn: i18t("tutorial.done.button"),''')
R('''        text: "Agora você conhece o básico: sobreviva, colete Fé, escolha bênçãos, derrote os chefes e resista até o amanhecer. Nada desta partida foi salvo. Boa jornada!",''','''        text: i18t("tutorial.done.text"),''')
R('''        title: "Tutorial pausado",
        btn: "Continuar",
        text: "Respire fundo. Quando estiver pronto, continue de onde parou.",''','''        title: i18t("tutorial.paused.title"),
        btn: i18t("common.continue"),
        text: i18t("tutorial.paused.text"),''')
for k,pt,en in [("gotIt","Entendi","Got it"),
("welcome.title","Bem-vindo, {name}!","Welcome, {name}!"),
("welcome.text","Você é um herói da fé e acabou de chegar ao campo de batalha. Sua arma ataca sozinha o demônio mais próximo: você só precisa se mover e sobreviver.","You are a hero of faith and have just arrived on the battlefield. Your weapon attacks the nearest demon on its own: all you need to do is move and survive."),
("moveTouch","Arraste o dedo pela tela para andar","Drag your finger across the screen to move"),("moveKeys","Use W A S D ou as setas para andar","Use W A S D or the arrow keys to move"),
("salvation.title","Salvação (sua vida)","Salvation (your health)"),
("salvation.text","Esta é a sua barra de Salvação. Cada golpe de um demônio a reduz. Se ela chegar a zero, a fé fraqueja e a partida termina.","This is your Salvation bar. Every hit from a demon lowers it. If it reaches zero, your faith falters and the run ends."),
("demons.title","Demônios!","Demons!"),
("demons.text","Eles vão perseguir você sem parar. Continue se movendo para não ser cercado: sua arma já atira neles automaticamente.","They will chase you relentlessly. Keep moving so you don't get surrounded: your weapon already fires at them automatically."),
("crystal.title","Cristal de Fé","Faith Crystal"),
("crystal.text","Todo demônio derrotado deixa um cristal de Fé. Chegue perto para coletar: ele enche a sua barra de Fé.","Every defeated demon leaves a Faith crystal. Get close to collect it: it fills your Faith bar."),
("levelUp.title","Você subiu de nível!","You leveled up!"),
("levelUp.text","A cada nível você escolhe 1 entre 3 bênçãos: armas, dons ou habilidades. Cartas mais raras são mais fortes. Escolha uma para continuar.","At each level you choose 1 of 3 blessings: weapons, gifts or abilities. Rarer cards are stronger. Pick one to continue."),
("boss.title","Um chefe apareceu!","A boss has appeared!"),
("boss.text","Chefes são demônios gigantes, muito mais fortes que os comuns. A vida dele aparece na barra lá em cima. Enquanto ele estiver vivo, você fica preso na arena: desvie dos ataques e continue atirando.","Bosses are giant demons, much stronger than the regular ones. Its health shows on the bar up top. While it is alive, you are trapped in the arena: dodge the attacks and keep firing."),
("dawn.title","O amanhecer","The dawn"),("dawn.button","Ver o amanhecer","See the dawn"),
("dawn.text","Este é o relógio da noite. Se você resistir até 10:00, o sol nasce, a luz destrói todos os demônios e você vence a partida. Vamos ver como é!","This is the night clock. If you hold out until 10:00, the sun rises, the light destroys all the demons and you win the run. Let's see how it looks!"),
("hint.faithBar","A barra de FÉ enche! Colete mais cristais para subir de nível.","The FAITH bar is filling up! Collect more crystals to level up."),
("hint.rack","Suas armas e dons ficam guardados aqui.","Your weapons and gifts are kept here."),
("done.title","Tutorial concluído!","Tutorial complete!"),("done.button","Ir para o menu","Go to the menu"),
("done.text","Agora você conhece o básico: sobreviva, colete Fé, escolha bênçãos, derrote os chefes e resista até o amanhecer. Nada desta partida foi salvo. Boa jornada!","Now you know the basics: survive, collect Faith, pick blessings, defeat the bosses and hold out until dawn. Nothing from this run was saved. Good journey!"),
("paused.title","Tutorial pausado","Tutorial paused"),("paused.text","Respire fundo. Quando estiver pronto, continue de onde parou.","Take a deep breath. When you are ready, pick up where you left off.")]:
    T("tutorial."+k,pt,en)
finish("29-tutorial")
