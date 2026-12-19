import { client } from '../../sanity/lib/client';
import { allSeasonsQuery } from '../../sanity/lib/queries';
import { CLOSING_TIME, DEADLINES } from '../lib/deadlines';
import { CONTACT_EMAIL, FILMFREEWAY_URL, INSTAGRAM_URL, SITE_URL } from '../lib/site';

export const revalidate = 3600;

// Experimental (llmstxt.org). Public season data only; search engines are not required to read it.
export async function GET() {
  const seasons = await client.fetch(allSeasonsQuery);

  const body = `# DELETE TV

> DELETE TV is an international platform for experimental film, video art, AI cinema and audiovisual experimentation, running broadcast seasons since 2015. It connects filmmakers and video artists worldwide through open calls, broadcasts and an online archive.

Selected works are broadcast in Austria on OKTO TV and livestreamed worldwide. The overall winner receives the DELETE TV Award.

## Season 13 – Open Call 2027

- Accepted work: video art, experimental short films, narrative art shorts, AI-assisted and AI-generated films
- Eligibility: artists worldwide
- Maximum runtime: 10 minutes; in English or with English subtitles
- Regular deadline: ${DEADLINES.regular.date}, ${CLOSING_TIME} (entry fee USD 20)
- Extended deadline: ${DEADLINES.extended.date}, ${CLOSING_TIME} (entry fee USD 35)
- Notification date: 14 March 2027
- Event dates: 18 April to 31 August 2027
- Submissions are made through FilmFreeway; entry fees are non-refundable
- Selected films are normally shown through non-commercial broadcast and livestream, with occasional reruns. The DELETE TV archive is not a public catalogue of full films on demand, though OKTO TV may make some episodes available for replay

- [Open Call 2027: requirements and FAQ](${SITE_URL}/open-call-2027)
- [Submit via FilmFreeway](${FILMFREEWAY_URL}): rules, terms and current deadlines

## Season archive

${seasons.map((s) => `- [${s.fullTitle}](${SITE_URL}/broadcast/${s.slug}): ${s.date} season`).join('\n')}

## About and contact

- [DELETE TV homepage](${SITE_URL}): news, season archive and newsletter
- [Instagram](${INSTAGRAM_URL})
- Email: ${CONTACT_EMAIL}
`;

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
