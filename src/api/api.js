export const SERVER = 'http://localhost:3001';

// One function for every request: GET, POST, PATCH, DELETE.
export async function api(path, { method = 'GET', body, userId } = {}) {
  const headers = {};
  if (userId) headers['X-User-Id'] = userId;
  if (body) headers['Content-Type'] = 'application/json';

  let response;
  try {
    response = await fetch(SERVER + '/api' + path, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error('Cannot reach the server. Is the backend running?');
  }

  const result = await response.json();
  if (!response.ok) throw new Error(errorText(result.error));
  return result; // { data } or { data, pagination }
}

// The API returns pages. This follows hasNextPage until everything is loaded.
export async function apiAll(path, options) {
  const separator = path.includes('?') ? '&' : '?';
  let page = 1;
  let rows = [];
  let hasNext = true;
  while (hasNext) {
    const result = await api(`${path}${separator}limit=100&page=${page}`, options);
    rows = [...rows, ...result.data];
    hasNext = result.pagination.hasNextPage;
    page = page + 1;
  }
  return { data: rows };
}

const friendly = {
  INSUFFICIENT_CAPACITY: 'Not enough packages left.',
  AVAILABILITY_EXPIRED: 'The pickup window has already ended.',
  AVAILABILITY_INACTIVE: 'The pickup window is closed.',
  LISTING_INACTIVE: 'This listing is not active.',
  ACTIVE_TRANSACTIONS_EXIST: 'Not allowed: this batch already has reservations.',
  INVALID_TRANSACTION_TIME: 'This action is not allowed at this time.',
  INVALID_STATUS_TRANSITION: 'The status has already changed. Refresh the page.',
  DUPLICATE_REVIEW: 'You have already reviewed this reservation.',
  FORBIDDEN: 'You do not have permission to do this.',
};

function errorText(error) {
  let text = friendly[error.code] ?? error.message;
  if (error.details?.availableQuantity !== undefined) {
    text += ` Available: ${error.details.availableQuantity}.`;
  } else if (error.code === 'VALIDATION_ERROR' && error.details) {
    text += ` Check: ${Object.keys(error.details).join(', ')}.`;
  }
  return text;
}
