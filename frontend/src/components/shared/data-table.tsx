"use client";

import { EmptyState } from "@/components/ui/states";
import { Table, TBody, Td, Th, THead } from "@/components/ui/table";
import { cn } from "@/lib/utils";

export type DataColumn<T> = {
  id: string;
  header: string;
  className?: string;
  cell: (row: T) => React.ReactNode;
};

export function DataTable<T>({
  caption,
  columns,
  rows,
  getRowKey,
  selectedKey,
  onSelectRow,
  emptyTitle = "No records found",
  emptyMessage = "Adjust your search or filters to inspect other items.",
  emptyAction,
}: {
  caption: string;
  columns: DataColumn<T>[];
  rows: T[];
  getRowKey: (row: T) => string;
  selectedKey?: string | null;
  onSelectRow?: (row: T) => void;
  emptyTitle?: string;
  emptyMessage?: string;
  emptyAction?: React.ReactNode;
}) {
  if (rows.length === 0) {
    return (
      <EmptyState
        title={emptyTitle}
        message={emptyMessage}
        action={emptyAction}
      />
    );
  }

  return (
    <Table caption={caption}>
      <THead>
        <tr>
          {columns.map((column) => (
            <Th key={column.id} className={column.className}>
              {column.header}
            </Th>
          ))}
        </tr>
      </THead>
      <TBody>
        {rows.map((row) => {
          const key = getRowKey(row);
          const selected = selectedKey === key;
          const interactive = Boolean(onSelectRow);

          return (
            <tr
              key={key}
              tabIndex={interactive ? 0 : undefined}
              onClick={onSelectRow ? () => onSelectRow(row) : undefined}
              onKeyDown={
                onSelectRow
                  ? (event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        onSelectRow(row);
                      }
                    }
                  : undefined
              }
              className={cn(
                "transition-colors",
                interactive ? "cursor-pointer hover:bg-ivory/80" : "hover:bg-ivory/60",
                selected ? "bg-teal-soft/35" : "",
              )}
            >
              {columns.map((column) => (
                <Td key={column.id} className={column.className}>
                  {column.cell(row)}
                </Td>
              ))}
            </tr>
          );
        })}
      </TBody>
    </Table>
  );
}
