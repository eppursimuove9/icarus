import { TransitionLink } from "./TransitionLink";

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.2em]">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.path} className="flex items-center gap-2">
              {last ? (
                <span aria-current="page" className="opacity-75">{item.name}</span>
              ) : (
                <>
                  <TransitionLink href={item.path} className="underline-offset-4 hover:underline">
                    {item.name}
                  </TransitionLink>
                  <span aria-hidden="true">/</span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
