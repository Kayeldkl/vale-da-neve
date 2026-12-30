# Vale da Neve

Um RPG de aventura no gelo, original, que roda no navegador. Ana e Floco procuram a sexta lanterna de um reino de neve: há uma vila aberta para explorar, fases que mudam a cada visita, missões, trenós, casa para decorar, quintal de blocos, quiz e puzzles.

## Jogar

Abra o `index.html` no navegador. É um arquivo só e funciona sem internet. O progresso fica salvo no próprio navegador.

## Montar a partir do código

```bash
npm install
node build.mjs
```

No link do GitHub, o jogo pode ser instalado na tela inicial do tablet e abre sem internet depois da primeira vez.

O código fica em `src/`; a montagem gera o `index.html`.

## Gráficos novos (prévia)

`node build-nova.mjs` monta `nova/index.html`: o mesmo jogo com materiais, luz, personagens, bichos e arquitetura refeitos (`src/graphics`). A prévia guarda o progresso separado do jogo principal. Em Pausa, "Gráficos" alterna entre automático, Ultra, Alto e Médio.
