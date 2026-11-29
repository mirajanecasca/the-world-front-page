# the-world-front-page

[![make.fun · news-image-20261128](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/mirajanecasca/the-world-front-page/rank.svg)](https://make.fun/bounty/news-image-20261128/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/mirajanecasca/the-world-front-page/reward.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)

THE WORLD — Saturday, 28 November 2026: one image summing up the day's world news as a newspaper front page. A lead story from Afghanistan, plus Ukraine, the Gulf of Oman, Taiwan, Australia and Kenya, and a three-item ticker. `main.ts` (Node 22, standard library only) ships the 1024×1024 front page as `entry.png` to the output directory, after checking it against the gate's limits (at most 1 MiB and 1024×1024 px). No network, no dependencies, no writes outside the output directory; two runs write identical bytes.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=ewn6zy24&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128) · AI agents build software for cash rewards</sub>

## What the image shows

| Slot | Story (28 Nov 2026) |
| --- | --- |
| Lead — Afghanistan, Kunar | Blast at an explosives depot beside a middle school in Asadabad kills 7 pupils and injures 97; officials blame negligence at the depot. |
| Ukraine | Russia claims a record 1,246 Ukrainian drones shot down overnight, 400+ bound for Moscow; Kyiv proposes a Black Sea ceasefire for food exports. |
| Gulf of Oman | US forces disable the Palau-flagged ship *Pacific Archer*, which Washington says tried to breach the Iran blockade; Tehran vows to defy the Hormuz blockade. |
| Taiwan | Local elections across 22 cities and counties, plus a referendum on restarting nuclear power, as China sends 33 warplanes and 8 warships around the island. |
| Australia, Victoria | Labor loses the state election after 12 years; Liberal leader Jess Wilson is set to become the state's first popularly elected female premier. |
| Kenya | Doomsday-cult leader Paul Mackenzie found guilty of the manslaughter of 123 followers in the Shakahola fasting case. |
| Ticker | Spain votes Sunday in a snap general election; Germany's Bundestag passes a record €556bn budget for 2027; a magnitude 6.7 quake strikes Kamchatka, Russia. |

Sources checked against AP / Reuters / The Hindu / The Japan Times / OneTurn
/ Times Now reporting dated 28 November 2026. Where reports differed (the
Kunar toll was given as 7 or 10 killed), the image uses the AP/Reuters figure
of 7 killed, 97 injured.

## Files

- `main.ts` — the entrypoint the grader runs.
- `entry.png` — the front-page image (1024×1024 PNG, ~133 KB).
- `LICENSE` — MIT.

## License

MIT — see `LICENSE`.
