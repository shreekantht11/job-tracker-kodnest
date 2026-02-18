interface BadgeProps {
  status: 'not-started' | 'in-progress' | 'shipped';
  className?: string;
}

const config = {
  'not-started': {
    label: 'Not Started',
    classes: 'bg-border text-muted',
  },
  'in-progress': {
    label: 'In Progress',
    classes: 'bg-warning/15 text-warning',
  },
  shipped: {
    label: 'Shipped',
    classes: 'bg-success/15 text-success',
  },
};

export function Badge({ status, className = '' }: BadgeProps) {
  const { label, classes } = config[status];

  return (
    <span
      className={`inline-flex items-center px-[16px] py-[4px] text-[13px] font-medium rounded-full ${classes} ${className}`}
    >
      {label}
    </span>
  );
}
