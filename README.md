# Adhan Home open mosque data

This folder builds the public mosque files that the Adhan Home directory loads. The output is published
on the `data` branch of this repository (not on the website), one JSON chunk per few thousand places,
plus a `manifest.json` with counts per country.

| Source | Licence | Credit |
| --- | --- | --- |
| Overture Maps Foundation, Places theme | Per dataset: CDLA Permissive 2.0 (Meta, Microsoft, PinMeTo and others), Apache 2.0 (Foursquare), CC0 1.0 (AllThePlaces) | "Data from" each dataset, kept per place in `extra.datasets` |
| Wikidata | CC0 1.0 | Wikidata |

Only places Overture is at least 60% sure of are kept, and places marked permanently closed are dropped.
Wikidata religion statements are kept as claims with a flag for whether Wikidata cites a source; the app
never guesses a mosque's affiliation from its name or location.

Runs weekly and when these files change (`.github/workflows/mosque-data.yml`). No secrets are used: the
job only reads public data and writes to this repository with the job's own token.
