import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),".."))
from i18n_batch import *
R('''          IS_PHONE
            ? "Arraste no lado esquerdo para se mover"
            : "Mova-se com WASD ou as setas",''','''          tx(IS_PHONE ? "gameplay.hint.moveTouch" : "gameplay.hint.moveKeys"),''')
R('''          manualOn()
            ? IS_PHONE
              ? "Arraste no lado direito para mirar e atirar"
              : "Mire com o mouse e clique para atirar"
            : "Suas armas atiram sozinhas",''','''          manualOn()
            ? tx(IS_PHONE ? "gameplay.hint.aimTouch" : "gameplay.hint.aimMouse")
            : tx("gameplay.hint.autoFire"),''')
R('[12, "Colete os cristais azuis: eles dão Fé"]','[12, tx("gameplay.hint.crystals")]')
R('[22, "Ao subir de nível, escolha com cuidado!"]','[22, tx("gameplay.hint.levelUp")]')
T("gameplay.hint.moveTouch","Arraste no lado esquerdo para se mover","Drag on the left side to move")
T("gameplay.hint.moveKeys","Mova-se com WASD ou as setas","Move with WASD or the arrow keys")
T("gameplay.hint.aimTouch","Arraste no lado direito para mirar e atirar","Drag on the right side to aim and fire")
T("gameplay.hint.aimMouse","Mire com o mouse e clique para atirar","Aim with the mouse and click to fire")
T("gameplay.hint.autoFire","Suas armas atiram sozinhas","Your weapons fire on their own")
T("gameplay.hint.crystals","Colete os cristais azuis: eles dão Fé","Collect the blue crystals: they give Faith")
T("gameplay.hint.levelUp","Ao subir de nível, escolha com cuidado!","Choose carefully when you level up!")
finish("11-dicas-iniciais")
