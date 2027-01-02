import { getCollection } from 'astro:content';

function sanitizeMdxToMarkdown(body, baseUrl) {
  return body
    .replace(/^import\s+.*$/gm, '')
    .replace(
      /<VideoPlayer\s+src="([^"]+)"\s*\/>/g,
      (_, src) => `[Demo video: ${baseUrl}${src}]`
    )
    .replace(
      /<figure>[\s\S]*?<figcaption>([\s\S]*?)<\/figcaption>[\s\S]*?<\/figure>/g,
      (_, cap) => `*Figure: ${cap.replace(/\s*\(click image to zoom\)\.?/gi, '').trim()}*`
    )
    .replace(
      /<img\b[^>]*alt="([^"]*)"[^>]*\/?>/g,
      (_, alt) => `*Image: ${alt.trim()}*`
    )
    .replace(
      /<details>\s*<summary>(?:<strong>)?([\s\S]*?)(?:<\/strong>)?<\/summary>/g,
      (_, heading) => `### ${heading.trim()}`
    )
    .replace(/<\/details>/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export async function GET({ site }) {
  const projects = (await getCollection('projects')).sort(
    (a, b) => a.data.order - b.data.order
  );
  const baseUrl = site?.toString().replace(/\/$/, '') || 'https://arnaudduflot.com';

  const sections = projects.map((p, idx) => {
    const metricsBlock = (p.data.metrics || [])
      .map((m) => `- ${m.label}: ${m.value}${m.sublabel ? ` (${m.sublabel})` : ''}`)
      .join('\n');

    const cleanBody = sanitizeMdxToMarkdown(p.body, baseUrl);

    return `## ${idx + 1}. ${p.data.title}

- URL: ${baseUrl}/projects/${p.slug}/
- Category: ${p.data.tag}
- Published: ${p.data.publishedAt.toISOString().split('T')[0]}
- Stack: ${p.data.stack.join(', ')}
- Summary: ${p.data.pitch}
- Context: ${p.data.context}
- Result: ${p.data.result}

### Key Metrics
${metricsBlock}

${cleanBody}`;
  });

  const text = `# Arnaud Duflot: Complete Portfolio & Case Studies

> AI Product Manager, AI Product Builder, Product Operations specialist, and Founding PM based in Paris, France. Core team member (5-person team) at HelloBible, an AI-native consumer mobile app (OpenAI API, stateful memory chat, bidirectional voice AI, camera vision, 20+ services), scaled from <2K to 10K+ peak DAU and 45K MAU (~37% W1 and ~20% W5 retention, >50% WAU/MAU). Previously Founding PM & Chief of Staff at Broke & Abroad and Data Scientist Intern at Gozem (BigQuery SQL on 901,413 records). Since Aug 2026: independent AI evaluation harnesses and 0-to-1 full-stack builds.

## Profile & Availability
- Base URL: ${baseUrl}/
- Role focus: AI Product Manager, AI Product Builder, Product Operations, Founding Product Manager
- Availability: Full-time (Paris, Remote EU/US, or Switzerland) and International Contractor (EU/US)
- Location & Timezone: Paris, France (CET/CEST, daily overlap with US East Coast)
- Languages: English (working language), French (native)
- Operating loop: Observe where the team loses hours, isolate what needs deterministic code versus what an LLM should read or draft, ship a lean first version, and verify outputs against real data.
- Email: duflot.arnaud@proton.me
- LinkedIn: https://www.linkedin.com/in/arnaudduflot/
- X (Twitter): https://x.com/arnaud_duflot
- CV (PDF): ${baseUrl}/assets/cv-arnaud-duflot.pdf
- Portfolio Deck (10-slide PDF): ${baseUrl}/assets/deck-arnaud-duflot.pdf

---

${sections.join('\n\n---\n\n')}
`;

  return new Response(text, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
