# Phase 2 proposal: the broadcast archive

Not implemented. Best started after the 17 February 2027 extended deadline.

## Why

Season pages hold a title, one line, an artist list and images. Sanity has a `film` type but no films in it, so no film or filmmaker can be found by name.

## Steps, in order

1. **Collect public film data** per season: title, filmmaker, country, year, runtime, synopsis, public viewing link, and the filmmaker's permission where needed. Import only these columns from FilmFreeway. Emails, addresses, notes and unselected submissions stay out of the public dataset.
2. **Add optional fields:** season `curatorNotes` and `broadcastDates`; film `slug`, `still`, `stillAlt`. Require film `status` to be set deliberately, so nothing is published as "accepted" by default.
3. **Expand season pages** with curator notes and a film list (title, filmmaker, runtime, viewing link).
4. **Add `/archive`:** all seasons, then search and filters by year, country and category.
5. **Film pages**, then filmmaker pages (needs a `person` type referenced by films), only where there is enough to say.
6. **Richer structured data:** Movie, Person and VideoObject (only with a real video, thumbnail and date), plus ItemList per season.
7. **Internal links:** season ↔ film ↔ filmmaker ↔ related news.

## Decisions needed from you

- Are viewing links public, and do the submission terms cover showing them?
- Which past seasons have usable film data?
- Should rejected and withdrawn submissions ever be stored in Sanity? Recommendation: no, not in the public dataset.
