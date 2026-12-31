import { images } from "@/public/images"
import { githubLogin } from "@/lib/github"
import { siteUrl } from "@/lib/site"
import { portfolioData } from "./data"

const { bio, education, email, experience, name, phone, seo, skills, social, title, updatedAt } = portfolioData

const personId = `${siteUrl}/#person`

const person = {
  "@type": "Person",
  "@id": personId,
  name,
  alternateName: [seo.siteName, githubLogin(social.github)],
  description: bio,
  image: `${siteUrl}${images.avatar}`,
  url: siteUrl,
  jobTitle: title,
  worksFor: { "@type": "Organization", name: experience[0].company },
  email: `mailto:${email}`,
  telephone: phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Caloocan City",
    addressRegion: "Metro Manila",
    addressCountry: "PH",
  },
  alumniOf: education.map(({ school }) => ({ "@type": "CollegeOrUniversity", name: school })),
  knowsAbout: [...skills.Languages, ...skills.Frontend, ...skills.Backend, ...skills.Databases],
  sameAs: Object.values(social),
}

/** schema.org graph for the home page: who the page is about, and the site's name. */
export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#profile`,
      url: siteUrl,
      name: seo.title,
      dateModified: `${updatedAt}T00:00:00+08:00`,
      mainEntity: person,
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: seo.siteName,
      alternateName: new URL(siteUrl).hostname.replace("www.", ""),
      description: seo.description,
      inLanguage: "en",
      publisher: { "@id": personId },
    },
  ],
}
