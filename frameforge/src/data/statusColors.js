export const STATUS_CONFIG = {
  draft: {
    label: 'Draft',
    color: 'bg-gray-500',
    textColor: 'text-gray-300',
    border: 'border-gray-500',
    hex: '#6b7280',
  },
  sketch: {
    label: 'Sketch',
    color: 'bg-blue-500',
    textColor: 'text-blue-300',
    border: 'border-blue-500',
    hex: '#3b82f6',
  },
  revision: {
    label: 'Revision',
    color: 'bg-amber-500',
    textColor: 'text-amber-300',
    border: 'border-amber-500',
    hex: '#f59e0b',
  },
  approved: {
    label: 'Approved',
    color: 'bg-green-500',
    textColor: 'text-green-300',
    border: 'border-green-500',
    hex: '#22c55e',
  },
};

export const STATUS_ORDER = ['draft', 'sketch', 'revision', 'approved'];
