import type { ChangelogDraft, ChangelogDraftListItem, GenerateDraftInput, UpdateDraftInput } from "./changify-types";

async function requestJson<T>(input: RequestInfo | URL, init?: RequestInit): Promise<T> {
  const response = await fetch(input, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers || {}),
    },
  });

  if (!response.ok) {
    let message = `${response.status} ${response.statusText}`;
    try {
      const data = (await response.json()) as { message?: string; error?: string };
      message = data.message || data.error || message;
    } catch {
      const text = await response.text();
      if (text) message = text;
    }
    throw new Error(message);
  }

  return (await response.json()) as T;
}

export const changifyApi = {
  async generateDraft(payload: GenerateDraftInput) {
    return requestJson<{ draft: ChangelogDraft }>("/api/changelog-drafts/generate", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },
  async listDrafts() {
    return requestJson<{ drafts: ChangelogDraftListItem[] }>("/api/changelog-drafts");
  },
  async getDraft(id: string) {
    return requestJson<{ draft: ChangelogDraft }>(`/api/changelog-drafts/${id}`);
  },
  async updateDraft(id: string, payload: UpdateDraftInput) {
    return requestJson<{ draft: ChangelogDraft }>(`/api/changelog-drafts/${id}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    });
  },
};
