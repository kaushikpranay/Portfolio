/**
 * Markdown chunking for the corpus. Splits each document on its `##` headings so
 * every chunk is a self-contained section with a heading for citation. Used
 * offline by scripts/build-embeddings.ts; the resulting chunks are committed in
 * data/embeddings.json and read verbatim at request time.
 */

export interface RawChunk {
  /** Source file name, e.g. "05-rate-limits.md". */
  source: string;
  /** Document title (the `#` h1). */
  docTitle: string;
  /** Section heading (the `##`), or the doc title for the lead section. */
  heading: string;
  /** The chunk text, heading included. */
  text: string;
}

export function chunkMarkdown(source: string, markdown: string): RawChunk[] {
  const lines = markdown.split(/\r?\n/);
  const docTitle = (lines.find((l) => l.startsWith("# ")) ?? source)
    .replace(/^#\s+/, "")
    .trim();

  const chunks: RawChunk[] = [];
  let heading = docTitle;
  let buf: string[] = [];

  const flush = () => {
    const body = buf.join("\n").trim();
    if (body.length > 0) {
      chunks.push({ source, docTitle, heading, text: body });
    }
    buf = [];
  };

  for (const line of lines) {
    if (line.startsWith("# ")) {
      // h1 — document title line; starts the lead section.
      continue;
    }
    if (line.startsWith("## ")) {
      flush();
      heading = line.replace(/^##\s+/, "").trim();
      buf.push(line);
    } else {
      buf.push(line);
    }
  }
  flush();
  return chunks;
}
