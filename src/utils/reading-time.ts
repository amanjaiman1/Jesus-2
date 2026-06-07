// Estimate reading time from raw markdown/text content.
export function readingTime(content: string): { minutes: number; words: number; text: string } {
  const clean = content
    .replace(/```[\s\S]*?```/g, ' ')      // code blocks
    .replace(/`[^`]*`/g, ' ')              // inline code
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ') // images
    .replace(/\[[^\]]*\]\([^)]*\)/g, ' ')  // links
    .replace(/[#>*_~`-]/g, ' ')            // md symbols
    .replace(/\s+/g, ' ')
    .trim();
  const words = clean ? clean.split(' ').length : 0;
  const minutes = Math.max(1, Math.round(words / 220));
  return { minutes, words, text: `${minutes} min read` };
}

// Format a date consistently across the site.
export function formatDate(date: Date | string): string {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
