export const STATUS = {
  pending: 'Reservation requested',
  confirmed: 'Reservation approved',
  in_progress: 'Ready for pickup',
  completed: 'Food collected',
  rejected: 'Rejected',
  withdrawn: 'Withdrawn',
  cancelled: 'Cancelled',
};

export const isActive = (txn) => ['pending', 'confirmed', 'in_progress'].includes(txn.status);

export function getActions(txn, userId, now = new Date()) {
  const isProvider = txn.providerId === userId;
  const windowStarted = now >= new Date(txn.listingSnapshot.startAt);
  const windowEnded = now >= new Date(txn.listingSnapshot.endAt);
  const actions = [];

  if (txn.status === 'pending' && isProvider) {
    if (!windowEnded) actions.push({ status: 'confirmed', label: 'Confirm' });
    actions.push({ status: 'rejected', label: 'Reject' });
  }
  if (txn.status === 'pending' && !isProvider) {
    actions.push({ status: 'withdrawn', label: 'Withdraw' });
  }
  if (txn.status === 'confirmed') {
    if (isProvider && !windowEnded) actions.push({ status: 'in_progress', label: 'Mark as ready' });
    actions.push({ status: 'cancelled', label: 'Cancel' });
  }
  if (txn.status === 'in_progress' && isProvider) {
    if (windowStarted) actions.push({ status: 'completed', label: 'Mark as collected' });
    if (windowEnded) actions.push({ status: 'cancelled', label: 'Cancel (not collected)', needsReason: true });
  }
  return actions;
}

export const sum = (rows, field) => rows.reduce((total, row) => total + row[field], 0);