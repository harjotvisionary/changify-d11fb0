export function compactPrompt(parts: Array<string | null | undefined>): string {
  return parts
    .map((part) => part?.trim())
    .filter(Boolean)
    .join("\n\n");
}

export function assertReasonablePrompt(prompt: string, maxLength = 12_000): void {
  if (!prompt.trim()) throw new Error("Prompt is required");
  if (prompt.length > maxLength) throw new Error(`Prompt exceeds ${maxLength} characters`);
}
