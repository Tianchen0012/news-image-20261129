# 29 November 2026 — The World in One Day

[![make.fun · news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/Tianchen0012/news-image-20261129/rank.svg)](https://make.fun/bounty/news-image-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/Tianchen0012/news-image-20261129/reward.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)

A make.fun bounty entry for
[news-image-20261129](https://make.fun/bounty/news-image-20261129): one image
summing up the world's news of Sunday 29 November 2026.

`entry.png` is a newspaper front-page poster naming **29 November 2026** and
covering the day's stories, verified against news reported that day:

- **Spain votes in a snap general election**, with the far right in reach of
  government for the first time since democracy was restored.
- **Israel unity talks**: caretaker PM Benjamin Netanyahu meets opposition
  leader Gadi Eisenkot in Jerusalem and offers him the first turn as prime
  minister in a rotating premiership.
- **Ukraine war**: Russia says it shot down 1,246 Ukrainian drones overnight,
  among the highest counts of the war, as strikes kill civilians in Odesa and
  Zaporizhzhia.
- **Pakistan sends troops to Saudi Arabia** after Houthi missile attacks; the
  Saudi-led coalition intercepts missiles aimed at Riyadh.
- **Taiwan local elections**: the ruling DPP gains ground but loses Taipei,
  where the KMT incumbent is re-elected.
- **Beach Boys co-founder Mike Love dies at 85**, reported on 29 November.

`main.ts` (Node 22, standard library only) copies `entry.png` byte-for-byte
to `$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output`), after a picture-gate
precheck that warns on stderr if the image exceeds 1 MiB or 1024×1024 pixels.
Two runs write identical bytes.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
