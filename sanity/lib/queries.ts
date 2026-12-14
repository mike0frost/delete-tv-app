import { groq } from 'next-sanity'

export const allSeasonsQuery = groq`
  *[_type == "season"] | order(number desc) {
    number, code, slug, title, fullTitle, desc, artists, date,
    "coverUrl": coverUrl,
    "imageUrls": imageUrls,
    wixUrl,
    seoTitle, seoDescription, coverAlt, _updatedAt,
  }
`

export const seasonBySlugQuery = groq`
  *[_type == "season" && slug == $slug][0] {
    number, code, slug, title, fullTitle, desc, artists, date,
    "coverUrl": coverUrl,
    "imageUrls": imageUrls,
    wixUrl,
    seoTitle, seoDescription, coverAlt, _updatedAt,
  }
`

export const allSlugsQuery = groq`*[_type == "season"] | order(number desc) { slug, _updatedAt }`

export const filmsBySeasonQuery = groq`
  *[_type == "film" && season._ref == $seasonId && status == "accepted"] | order(director asc) {
    _id, title, director, directorCountry, synopsis, runtime, productionYear, category, vimeoUrl, directorBio,
  }
`

// Only the 9 newest are shown (keeps the grid a clean 3x3); older items stay in Sanity for the record.
export const newsItemsQuery = groq`
  *[_type == "newsItem"] | order(order desc) [0...9] {
    _id,
    "imageUrl": image.asset->url,
    "width": image.asset->metadata.dimensions.width,
    "height": image.asset->metadata.dimensions.height,
    caption, headline, description, altText, link, _updatedAt,
  }
`

export const allFilmsQuery = groq`
  *[_type == "film" && status == "accepted"] | order(season->number desc, director asc) {
    _id, title, director, directorCountry, synopsis, runtime, productionYear, category,
    "seasonCode": season->code,
    "seasonNumber": season->number,
    "seasonSlug": season->slug,
  }
`
