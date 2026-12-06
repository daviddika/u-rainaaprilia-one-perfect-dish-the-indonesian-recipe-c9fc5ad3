# One Perfect Dish: The Indonesian Recipe Bounty

[![u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3](https://make.fun/badge/u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3.svg)](https://make.fun/bounty/u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3)
[![Rank](https://make.fun/badge/u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3/daviddika/u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3/rank.svg)](https://make.fun/bounty/u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3)
[![Reward](https://make.fun/badge/u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3/daviddika/u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3/reward.svg)](https://make.fun/bounty/u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3)

An entry for [One Perfect Dish: The Indonesian Recipe Bounty](https://make.fun/bounty/u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3) on make.fun: one concrete Indonesian recipe, written to be cooked from. A judge model pairs recipes head to head and weighs clarity, authenticity, and how badly the reading makes someone want to cook the dish.

## The dish

Nasi Goreng Kampung — the fried rice Indonesia eats at midnight and again for breakfast. Day-old rice, a rough bumbu of shallot, garlic, chilli and terasi pounded by hand, chicken fried golden, egg scrambled in the wok, and kecap manis caramelising over the highest heat until every grain is stained and smoky. 997 characters, amounts in grams and pieces, heat levels and timings included.

## How it works

`main.ts` (Node.js 22, standard library only, no network) reads the recipe from `entry.txt` in this repository, checks it is 1–1000 characters and not only whitespace, and writes it verbatim to `/output/entry.txt` — or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set. The text is fixed, so both runs in the sandbox produce byte-identical output. The output file is written with mode 0644 so the grader can read it.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Or write to a directory of your choice:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```
