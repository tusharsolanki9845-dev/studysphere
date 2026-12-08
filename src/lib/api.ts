import type {
  CatalogData,
  ContactSubmission,
  ModerationStatus,
  PyqPaper,
  SearchResultItem,
  StudyNote,
} from '../shared/types';

export interface UploadReceipt {
  ok: boolean;
  id: string;
  title: string;
  status: ModerationStatus;
  message: string;
}

export interface ReviewQueue {
  notes: StudyNote[];
  pyqs: PyqPaper[];
  contacts: ContactSubmission[];
}

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/+$/, '');

async function requestJson<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${url}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options?.headers ?? {}),
    },
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const errMsg = typeof data?.error === 'string' ? data.error : `Request failed (${response.status})`;
    throw new Error(errMsg);
  }
  return data as T;
}

export const api = {
  getCatalog(options?: { bypassCache?: boolean }): Promise<CatalogData> {
    if (options?.bypassCache) {
      return requestJson<CatalogData>(`/api/catalog?fresh=${Date.now()}`, {
        cache: 'no-store',
      });
    }
    return requestJson<CatalogData>('/api/catalog');
  },

  search(query: string): Promise<{ query: string; results: SearchResultItem[] }> {
    return requestJson<{ query: string; results: SearchResultItem[] }>(
      `/api/search?q=${encodeURIComponent(query)}`
    );
  },

  uploadSubjectNote(
    subjectCode: string,
    payload: {
      title: string;
      unitNumber?: number;
      authorName: string;
      license: StudyNote['license'];
      summary: string;
      contentMarkdown: string;
      resourceUrl?: string;
      confirmedOriginal: boolean;
    }
  ): Promise<UploadReceipt> {
    return requestJson<UploadReceipt>(`/api/subjects/${encodeURIComponent(subjectCode)}/notes`, {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  uploadSubjectPyq(
    subjectCode: string,
    payload: {
      title: string;
      examYear: number;
      examSession: PyqPaper['examSession'];
      paperType: PyqPaper['paperType'];
      authorNote: string;
      questionsText: string;
      resourceUrl?: string;
      confirmedOriginal: boolean;
    }
  ): Promise<UploadReceipt> {
    return requestJson<UploadReceipt>(`/api/subjects/${encodeURIComponent(subjectCode)}/pyqs`, {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  submitContact(payload: {
    name: string;
    email: string;
    category: ContactSubmission['category'];
    subjectContext?: string;
    message: string;
  }): Promise<{ ok: boolean; id: string; message: string }> {
    return requestJson('/api/contact', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  // ---- Admin (token is kept in sessionStorage by the Admin page, never in the bundle) ----
  adminQueue(token: string): Promise<ReviewQueue> {
    return requestJson<ReviewQueue>('/api/admin/submissions', {
      headers: { Authorization: `Bearer ${token}` },
      cache: 'no-store',
    });
  },

  adminReview(token: string, kind: 'note' | 'pyq', id: string, action: 'approve' | 'reject' | 'delete') {
    return requestJson<{ ok: boolean }>('/api/admin/review', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ kind, id, action }),
    });
  },

  adminContact(token: string, id: string, action: 'reviewed' | 'delete') {
    return requestJson<{ ok: boolean }>('/api/admin/contact', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ id, action }),
    });
  },
};
