"use client";

import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FilterSelect, SearchInput } from "@/components/ui/forms";

export type FilterOption = {
  value: string;
  label: string;
};

export type FilterConfig = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: FilterOption[];
};

export function SearchFilterBar({
  search,
  onSearchChange,
  searchLabel = "Search",
  searchPlaceholder = "Search records...",
  filters = [],
  onReset,
  actions,
}: {
  search: string;
  onSearchChange: (value: string) => void;
  searchLabel?: string;
  searchPlaceholder?: string;
  filters?: FilterConfig[];
  onReset?: () => void;
  actions?: React.ReactNode;
}) {
  const hasActiveFilter = Boolean(search) || filters.some((filter) => filter.value !== "all");

  return (
    <div className="surface flex flex-col gap-3 p-4 lg:flex-row lg:items-center">
      <SearchInput
        label={searchLabel}
        placeholder={searchPlaceholder}
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
      />
      <div className="flex flex-wrap items-center gap-3">
        {filters.map((filter) => (
          <FilterSelect
            key={filter.id}
            label={filter.label}
            value={filter.value}
            onChange={(event) => filter.onChange(event.target.value)}
          >
            {filter.options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </FilterSelect>
        ))}
        {onReset && hasActiveFilter ? (
          <Button variant="ghost" size="sm" onClick={onReset}>
            <RotateCcw className="size-4" aria-hidden />
            Reset
          </Button>
        ) : null}
        {actions}
      </div>
    </div>
  );
}
