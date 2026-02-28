import type { FilterCategory } from '../types';
import styles from './FilterBar.module.css';

interface FilterBarProps {
  categories: string[];
  active: FilterCategory;
  onSelect: (category: FilterCategory) => void;
}

export default function FilterBar({ categories, active, onSelect }: FilterBarProps) {
  return (
    <div className={styles.filterBar}>
      {categories.map((cat) => (
        <button
          key={cat}
          className={`${styles.filterBtn} ${active === cat ? styles.active : ''}`}
          onClick={() => onSelect(cat)}
        >
          {cat === 'all' ? 'All Work' : cat}
          {active === cat && <span className={styles.activePill} />}
        </button>
      ))}
    </div>
  );
}
