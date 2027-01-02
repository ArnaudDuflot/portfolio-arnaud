import { getCollection } from 'astro:content';

export async function GET({ site }) {
  const projects = (await getCollection('projects')).sort(
    (a, b) => a.data.order - b.data.order
  );
  const baseUrl = site?.toString().replace(/\/$/, '') || 'https://arnaudduflot.com';

  const caseStudyLines = projects
    .map(
      (p) =>
        `- [${p.data.title}](${baseUrl}/projects/${p.slug}/): [${p.data.tag}] ${p.data.pitch} Result: ${p.data.result}`
    )
    .join('\n');

  const text = `# Arnaud Duflot

> AI Product Manager, AI Product Builder, Product Operations specialist, and Founding PM based in Paris, France. Core team member (5-person team) at HelloBible, an AI-native consumer mobile app (OpenAI API, stateful memory chat, bidirectional voice AI, camera vision, 20+ services), scaled from <2K to 10K+ peak DAU and 45K MAU (~37% W1 and ~20% W5 retention, >50% WAU/MAU). Previously Founding PM & Chief of Staff at Broke & Abroad and Data Scientist Intern at Gozem (BigQuery SQL on 901,413 records). Since Aug 2026: independent AI evaluation harnesses and 0-to-1 full-stack builds. Available for full-time roles (Paris, Remote EU/US, or Switzerland) and international contractor engagements.

Base URL: ${baseUrl}/

## Quick Profile
- Role focus: AI Product Manager, AI Product Builder, Product Operations, Founding Product Manager
- Availability: Full-time (Paris, Remote EU/US, or Switzerland) and International Contractor (EU/US)
- Location & Timezone: Paris, France (CET/CEST, daily overlap with US East Coast)
- Languages: English (working language), French (native)
- Core Stack: n8n, Node.js, Python, SQL, Google BigQuery, scikit-learn, Giskard, JavaScript/TypeScript, Next.js, React, MongoDB, OpenAI API, Anthropic Claude API, Google Gemini API, DeepL API, Zendesk API, RevenueCat, Linear, Google Sheets
- Email: duflot.arnaud@proton.me
- LinkedIn: https://www.linkedin.com/in/arnaudduflot/
- X (Twitter): https://x.com/arnaud_duflot
- CV (PDF): ${baseUrl}/assets/cv-arnaud-duflot.pdf
- Portfolio Deck (10-slide PDF): ${baseUrl}/assets/deck-arnaud-duflot.pdf

## Case Studies
${caseStudyLines}

## Machine-Readable Resources
- [Full Portfolio & Case Studies (Markdown)](${baseUrl}/llms-full.txt): Complete single-file Markdown export of Arnaud Duflot's profile and all ${projects.length} case studies with verified metrics and technical architecture details.
- [XML Sitemap](${baseUrl}/sitemap.xml): Canonical URL index with last-modified dates.
`;

  return new Response(text, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
