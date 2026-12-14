import { CATEGORIES, CATEGORY_TITLES, type Category } from "../registry/types";

interface CategoryFilterProps {
  /** "all" or a category id. */
  selected: string;
  counts: Record<string, number>;
  total: number;
  onSelect: (value: string) => void;
}

/** Side navigation: "All" plus one entry per category with its component count. */
export function CategoryFilter({ selected, counts, total, onSelect }: CategoryFilterProps) {
  const items: { id: string; label: string; count: number }[] = [
    { id: "all", label: "All components", count: total },
    ...CATEGORIES.map((id: Category) => ({ id, label: CATEGORY_TITLES[id], count: counts[id] ?? 0 })),
  ];
  return (
    <nav aria-label="Categories" className="bd-sidebar">
      <ul className="bd-cat-list">
        {items.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              className="bd-cat"
              aria-current={selected === item.id ? "true" : undefined}
              onClick={() => onSelect(item.id)}
            >
              <span>{item.label}</span>
              <span className="bd-cat-count">{item.count}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
