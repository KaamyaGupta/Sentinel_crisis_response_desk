import { Breadcrumbs, PageHeading } from "@/components/ui/page-heading";

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

export function PageHeader({
  title,
  description,
  actions,
  breadcrumbs,
  eyebrow,
  as = "h1",
}: {
  title: string;
  description?: string;
  actions?: React.ReactNode;
  breadcrumbs?: BreadcrumbItem[];
  eyebrow?: string;
  as?: "h1" | "h2";
}) {
  return (
    <header className="space-y-3 border-b border-line pb-6">
      {breadcrumbs && breadcrumbs.length > 0 ? <Breadcrumbs items={breadcrumbs} /> : null}
      <PageHeading
        eyebrow={eyebrow}
        title={title}
        description={description}
        actions={actions}
        as={as}
      />
    </header>
  );
}
