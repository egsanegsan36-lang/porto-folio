async function parse(response) {
  const text = await response.text();
  let data = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = { raw: text };
    }
  }
  if (!response.ok) {
    const error = new Error(data?.error || `HTTP ${response.status}`);
    error.status = response.status;
    error.data = data;
    throw error;
  }
  return data;
}

const jsonHeaders = { Accept: 'application/json', 'Content-Type': 'application/json' };

export const api = {
  get: (path) => fetch(path, { credentials: 'same-origin', headers: { Accept: 'application/json' } }).then(parse),
  post: (path, body) =>
    fetch(path, {
      method: 'POST',
      credentials: 'same-origin',
      headers: jsonHeaders,
      body: JSON.stringify(body ?? {})
    }).then(parse),
  put: (path, body) =>
    fetch(path, {
      method: 'PUT',
      credentials: 'same-origin',
      headers: jsonHeaders,
      body: JSON.stringify(body ?? {})
    }).then(parse),
  del: (path) =>
    fetch(path, { method: 'DELETE', credentials: 'same-origin', headers: { Accept: 'application/json' } }).then(parse),
  upload: async (file) => {
    const form = new FormData();
    form.append('file', file);
    return fetch('/api/admin/upload', { method: 'POST', credentials: 'same-origin', body: form }).then(parse);
  }
};
