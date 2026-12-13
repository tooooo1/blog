interface PageHeaderProps {
  title: string;
  description?: string;
}

export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <header className="mb-10">
      <h1 className="text-[28px] font-bold tracking-tight leading-tight">{title}</h1>
      {description && (
        <p className="text-sm text-[color:var(--muted)] mt-1.5">
          {description}
        </p>
      )}
    </header>
  );
}
