# Lúcifer — chefe final da Vigília Eterna (v0.71)

## Fluxo
`idle → warn (29:45) → entrance (30:00) → p1 (Anjo de Luz) → trans (50% da vida) → p2 (Anjo Caído) → defeat → rescue → endRun(true)`.
Estado em `G.lx`; módulo "LÚCIFER" no `game.js` (busque por `FINAL BOSS`/`lxBegin`). Não usa `BOSS_DEFS`, `BOSS_PAT` nem `bossIdx`. Aos 30:00 o relógio congela, a simulação para durante as cutscenes e os chefes convencionais não nascem mais (nos últimos 75 s antes do gatilho também não).

## Ataques
- **1ª forma:** Coroa de Luz (anel com corredor seguro), Leque Radiante, Passo Celestial (blink), Raio da Falsa Luz (feixe com aviso), Invocar Anjos de Luz (Serafim Falso, máx. 6 vivos).
- **2ª forma:** Fogo Infernal (marcas no chão, explosão e brasas por 3,6 s), Espiral das Trevas, Queda do Caído (investida), Leque Sombrio, Raio Infernal (dois feixes), Invocar Espectros Demoníacos (Espectro do Abismo, máx. 5 vivos).
Um ataque por vez; recarga 2,4 s (1ª) e 1,7 s (2ª).

## Valores de balanceamento
| Parâmetro | Valor | Motivo |
|---|---|---|
| Vida base | 28.000 (barra única) | calibrada por simulação (abaixo) |
| Escala de build | +2%/nível de arma ou dom acima de 3, teto +35% | mesma fórmula de `spawnBoss` |
| Modificador de mundo | `RUN.world.hp` e `.spd`, aplicados uma vez | sem multiplicar escalonamento temporal |
| Dano de contato/orbes | 45 | acima do Dragão, abaixo do esperado em 30 min |
| Velocidade | 30 (×1,25 na 2ª forma) | chefes convencionais usam 20–34 |
| Divisão de fase | 50% | transição única; dano excedente descartado |
| Invocações | sem XP/moedas | evita exploração |

Simulação (motor real, passos de 1/15 s, cartas escolhidas automaticamente, jogador imortal andando em círculo, build de ~30 min com 6 armas nível 6): com vida base 16.000 a 1ª forma caiu em ~15 s (curta demais); com 42.000, ~67 s por fase (longa demais); com 28.000: 1ª forma ~30–40 s e 2ª ~35–40 s na maioria das sementes, e ~100 s no pior caso. **Não foi validado com jogadores humanos nem em aparelho Android.**

## Ajustes pós-teste
- Troca de sprite do herói Lúcifer corrigida (`lxHeroApply`: tabela de quadros + sprites-base); história do herói e Notas da Versão 0.71 adicionadas.

## Fogo Infernal (arma do herói) — Correntes Infernais
Comportamento próprio `chain_hook` (não é mais fogo caindo do céu, nem o chicote em linha): cada disparo lança N correntes de ferro em chamas contra os N demônios mais próximos, **puxa** cada um para perto, o **queima** (2,4 s) e o mantém **preso** à corrente por ~0,9 s (dano contínuo + lentidão).
- Níveis: base 2 correntes, alcance 110, dano 7, recarga 2,2 s; +1 corrente, +20 alcance, +4 dano, recarga −15%, +1 corrente e puxão maior.
- Evolução (3 caminhos, cada um com maestria): **Grilhões Ardentes → Algemas Eternas** (prisão 1,3 s → 2,0 s), **Elos Explosivos → Cadeia em Brasa** (explode ao soltar), **Cadeia sem Fim → Legião Acorrentada** (salta 1 → 2 vezes, +1/+2 correntes).
- Evolução Suprema **Prisão do Abismo** (exige o dom Unção Duradoura): +1 corrente, dano ×1,25, alcance ×1,15, puxão ×1,4, +1 salto e explosão ao soltar.
- Ícone: coloque `assets/icons/hellfire.png` (quadrado, fundo transparente) e o jogo o usa sozinho, inclusive nos ícones de evolução e maestria; sem o arquivo, usa o desenho em código.

## Pendências conhecidas
- ID do Play Games da conquista `lucifer` (`android-bridge.js`): criar no Play Console e preencher.
- Sem troca de música por fase (usa os efeitos sonoros existentes).
- A grade "Preparar a Jornada" agora tem Lúcifer além do Mendigo: rola para a 4ª linha.
- Testes em Android/Capacitor, Cloud Save, rankings e compra do ícone pela Loja não foram executados.

## Debug (somente `?debug` no navegador)
`__dbg.lx`: `start(hero,modo)`, `warn()`, `to2959()`, `trigger()`, `hp(pct)`, `hit(n)`, `phase2()`, `win()`, `unlock()`, `relock()`, `modal()`, `skipRescue()`, `form(f)`, `step(dt,n)`.

## Sincronizar e gerar o Android
`npx cap sync android` e gerar o `.aab` como nas versões anteriores. Não há novos assets externos.
