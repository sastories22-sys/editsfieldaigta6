import { BreadcrumbJsonLd } from './JsonLd';

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm">
      <ol className="flex flex-wrap items-center gap-1.5 text-sand-400">
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-1.5">
            {i > 0 && <span aria-hidden="true">/</span>}
            {item.href ? (
              <a href={item.href} className="hover:text-miami-300 transition-colors">
                {item.label}
              </a>
            ) : (
              <span className="text-sand-200" aria-current="page">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
      <BreadcrumbJsonLd items={items} />
    </nav>
  );
}
