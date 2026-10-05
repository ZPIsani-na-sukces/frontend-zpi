import React from 'react';

export const Table = React.forwardRef<HTMLTableElement, React.TableHTMLAttributes<HTMLTableElement>>(
  ({ className = '', ...props }, ref) => (
    <div className="w-full overflow-x-auto">
      <table
        ref={ref}
        className={`w-full text-left border-collapse ${className}`}
        {...props}
      />
    </div>
  )
);
Table.displayName = 'Table';

export const TableHeader = React.forwardRef<HTMLTableSectionElement, React.HTMLAttributes<HTMLTableSectionElement>>(
  ({ className = '', ...props }, ref) => (
    <thead ref={ref} className={`bg-gray-50/50 border-b border-gray-100 ${className}`} {...props} />
  )
);
TableHeader.displayName = 'TableHeader';

export const TableBody = React.forwardRef<HTMLTableSectionElement, React.HTMLAttributes<HTMLTableSectionElement>>(
  ({ className = '', ...props }, ref) => (
    <tbody ref={ref} className={`${className}`} {...props} />
  )
);
TableBody.displayName = 'TableBody';

export const TableRow = React.forwardRef<HTMLTableRowElement, React.HTMLAttributes<HTMLTableRowElement>>(
  ({ className = '', ...props }, ref) => (
    <tr
      ref={ref}
      className={`border-b border-gray-100 last:border-0 hover:bg-gray-50/80 transition-colors ${className}`}
      {...props}
    />
  )
);
TableRow.displayName = 'TableRow';

export const TableHead = React.forwardRef<HTMLTableCellElement, React.ThHTMLAttributes<HTMLTableCellElement>>(
  ({ className = '', ...props }, ref) => (
    <th
      ref={ref}
      className={`px-4 md:px-6 py-4 text-label-medium text-gray-500 align-middle ${className}`}
      {...props}
    />
  )
);
TableHead.displayName = 'TableHead';

export const TableCell = React.forwardRef<HTMLTableCellElement, React.TdHTMLAttributes<HTMLTableCellElement>>(
  ({ className = '', ...props }, ref) => (
    <td
      ref={ref}
      className={`px-4 md:px-6 py-4 align-middle text-body-medium text-gray-700 ${className}`}
      {...props}
    />
  )
);
TableCell.displayName = 'TableCell';

export interface TableEmptyProps {
  colSpan: number;
  title: string;
  description?: string;
  icon?: React.ReactNode;
}

export function TableEmpty({ colSpan, title, description, icon }: TableEmptyProps) {
  return (
    <tr>
      <td colSpan={colSpan} className="px-6 py-16 text-center">
        <div className="text-gray-500 border-2 border-dashed border-gray-200 rounded-xl bg-gray-50/50 max-w-sm mx-auto p-6 flex flex-col items-center justify-center">
          {icon && <div className="mb-4 text-gray-400">{icon}</div>}
          <p className="text-title-small text-gray-900 mb-1">{title}</p>
          {description && <p className="text-body-small">{description}</p>}
        </div>
      </td>
    </tr>
  );
}
