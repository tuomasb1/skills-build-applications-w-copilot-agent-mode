const rawCodespaceName = import.meta.env.VITE_CODESPACE_NAME;

const codespaceName = typeof rawCodespaceName === 'string' ? rawCodespaceName.trim() : '';

export function getApiBaseUrl() {
  if (codespaceName) {
    return `https://${codespaceName}-8000.app.github.dev/api`;
  }

  return 'http://localhost:8000/api';
}

export function buildResourceUrl(resource) {
  const normalizedResource = String(resource).replace(/^\/+|\/+$/g, '');
  return `${getApiBaseUrl()}/${normalizedResource}/`;
}

export function normalizeCollectionResponse(payload) {
  if (Array.isArray(payload)) {
    return payload;
  }

  if (!payload || typeof payload !== 'object') {
    return [];
  }

  if (Array.isArray(payload.results)) {
    return payload.results;
  }

  if (Array.isArray(payload.items)) {
    return payload.items;
  }

  if (Array.isArray(payload.data)) {
    return payload.data;
  }

  return [];
}

export function getPaginationMeta(payload) {
  if (!payload || Array.isArray(payload) || typeof payload !== 'object') {
    return null;
  }

  const page = payload.page ?? payload.currentPage;
  const totalPages = payload.totalPages ?? payload.pages;
  const total = payload.total ?? payload.count;

  if (page == null && totalPages == null && total == null) {
    return null;
  }

  return { page, totalPages, total };
}

export async function fetchResource(resource) {
  const response = await fetch(buildResourceUrl(resource));

  if (!response.ok) {
    throw new Error(`Request failed (${response.status})`);
  }

  const payload = await response.json();
  return {
    items: normalizeCollectionResponse(payload),
    pagination: getPaginationMeta(payload),
    sourceUrl: buildResourceUrl(resource),
  };
}
