// Extract headings from markdown content for TOC
export function extractHeadings(content: string): { id: string; text: string; level: number }[] {
  const headingRegex = /^(#{1,3})\s+(.+)$/gm;
  const headings: { id: string; text: string; level: number }[] = [];
  let match;

  while ((match = headingRegex.exec(content)) !== null) {
    const level = match[1].length;
    const text = match[2].trim();
    const id = text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    headings.push({ id, text, level });
  }

  return headings;
}

// Extract headings from HTML content for TOC
export function extractHeadingsFromHtml(html: string): { id: string; text: string; level: number }[] {
  const headings: { id: string; text: string; level: number }[] = [];
  const h2Regex = /<h2[^>]*id="([^"]*)"[^>]*>([^<]*)<\/h2>/gi;
  const h3Regex = /<h3[^>]*id="([^"]*)"[^>]*>([^<]*)<\/h3>/gi;
  const h2NoId = /<h2[^>]*>([^<]*)<\/h2>/gi;
  const h3NoId = /<h3[^>]*>([^<]*)<\/h3>/gi;

  let m;
  while ((m = h2Regex.exec(html)) !== null) {
    headings.push({ id: m[1], text: m[2].trim(), level: 2 });
  }
  while ((m = h3Regex.exec(html)) !== null) {
    headings.push({ id: m[1], text: m[2].trim(), level: 3 });
  }
  if (headings.length === 0) {
    let idx = 0;
    while ((m = h2NoId.exec(html)) !== null) {
      const id = `heading-${idx++}`;
      headings.push({ id, text: m[1].trim(), level: 2 });
    }
    while ((m = h3NoId.exec(html)) !== null) {
      const id = `heading-${idx++}`;
      headings.push({ id, text: m[1].trim(), level: 3 });
    }
  }

  return headings;
}
