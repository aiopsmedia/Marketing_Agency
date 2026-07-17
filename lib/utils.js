export function formatCurrency(n) {
  if (n >= 10000000) return `₹${(n / 10000000).toFixed(1)}Cr`;
  if (n >= 100000) return `₹${(n / 100000).toFixed(1)}L`;
  if (n >= 1000) return `₹${(n / 1000).toFixed(1)}K`;
  return `₹${n}`;
}

export function formatNumber(n) {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return n.toString();
}

export function formatDate(d) {
  if (!d) return '';
  const date = new Date(d);
  return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

export function formatDateTime(d) {
  if (!d) return '';
  const date = new Date(d);
  return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

export function timeAgo(d) {
  const seconds = Math.floor((Date.now() - new Date(d).getTime()) / 1000);
  if (seconds < 60) return 'just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
  return formatDate(d);
}

export function cn(...classes) { return classes.filter(Boolean).join(' '); }

export function getStatusColor(status) {
  const map = {
    'Active': 'active', 'Paused': 'paused', 'Completed': 'completed', 'Failed': 'failed',
    'Draft': 'pending', 'Scheduled': 'pending', 'Published': 'active', 'Pending Approval': 'pending',
    'Rejected': 'failed', 'New': 'active', 'New Lead': 'active', 'Contacted': 'pending',
    'Qualified': 'active', 'Proposal Sent': 'pending', 'Negotiation': 'pending', 'Closed Won': 'completed',
    'Closed Lost': 'failed', 'Won': 'completed', 'Lost': 'failed', 'Onboarding': 'pending',
    'Churned': 'failed', 'Ready': 'completed', 'In Review': 'pending', 'In Progress': 'pending',
    'Away': 'paused', 'Offline': 'paused', 'Busy': 'paused', 'Archived': 'paused',
  };
  return map[status] || 'pending';
}
