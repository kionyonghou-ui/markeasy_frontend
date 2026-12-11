// lib/api.ts

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

interface FetchOptions<TBody = unknown> extends Omit<RequestInit, 'body' | 'method'> {
  method?: HttpMethod;
  body?: TBody;
}

export async function apiRequest<TResponse, TBody = unknown>(
  endpoint: string,
  options: FetchOptions<TBody> = {}
): Promise<TResponse> {
  const { method = 'GET', body, headers, ...customConfig } = options;

  const isFormData = body instanceof FormData;

  const config: RequestInit = {
    method,
    ...customConfig,
    headers: {
      Accept: 'application/json',
      // Only set JSON content-type if not uploading files (FormData)
      ...(!isFormData && body ? { 'Content-Type': 'application/json' } : {}),
      ...headers,
    },
  };

  if (body) {
    config.body = isFormData ? body : JSON.stringify(body);
  }

  const response = await fetch(`${process.env.NEXT_URL_API}${endpoint}`, config);

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `API Error: ${response.status}`);
  }

  return response.json() as Promise<TResponse>;
}

// Add to the bottom of lib/api.ts

export const api = {
  get: <TResponse>(endpoint: string, options?: Omit<FetchOptions, 'method' | 'body'>) =>
    apiRequest<TResponse>(endpoint, { ...options, method: 'GET' }),

  post: <TResponse, TBody = unknown>(endpoint: string, body: TBody, options?: Omit<FetchOptions, 'method' | 'body'>) =>
    apiRequest<TResponse, TBody>(endpoint, { ...options, method: 'POST', body }),

  put: <TResponse, TBody = unknown>(endpoint: string, body: TBody, options?: Omit<FetchOptions, 'method' | 'body'>) =>
    apiRequest<TResponse, TBody>(endpoint, { ...options, method: 'PUT', body }),

  patch: <TResponse, TBody = unknown>(endpoint: string, body: TBody, options?: Omit<FetchOptions, 'method' | 'body'>) =>
    apiRequest<TResponse, TBody>(endpoint, { ...options, method: 'PATCH', body }),

  delete: <TResponse>(endpoint: string, options?: Omit<FetchOptions, 'method' | 'body'>) =>
    apiRequest<TResponse>(endpoint, { ...options, method: 'DELETE' }),
};
