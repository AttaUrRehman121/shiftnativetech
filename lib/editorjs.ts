import edjsHTML from "editorjs-html";

const edjsParser = edjsHTML();

export type EditorJsOutputData = {
  blocks?: Array<{ type: string; data?: Record<string, unknown> }>;
  version?: string;
};

export function isEditorJsContent(content: string): boolean {
  if (!content || typeof content !== "string") return false;
  const trimmed = content.trim();
  if (!trimmed.startsWith("{")) return false;
  try {
    const parsed = JSON.parse(content) as EditorJsOutputData;
    return Array.isArray(parsed?.blocks);
  } catch {
    return false;
  }
}

export function contentToHtml(content: string): string {
  if (!content) return "";
  if (!isEditorJsContent(content)) return content;

  try {
    const data = JSON.parse(content) as EditorJsOutputData;
    const htmlParts = edjsParser.parse({ ...data, blocks: data.blocks ?? [] } as Parameters<typeof edjsParser.parse>[0]);
    if (Array.isArray(htmlParts)) {
      return htmlParts.join("");
    }
    return typeof htmlParts === "string" ? htmlParts : "";
  } catch {
    return content;
  }
}
