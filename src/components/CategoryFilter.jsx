import PropTypes from 'prop-types';
import { CATEGORIES, categoryLabel } from '../utils/format';

export default function CategoryFilter({ value, onChange }) {
  return (
    <div className="filter">
      <label htmlFor="category-filter">Filtrar por categoría</label>
      <select
        id="category-filter"
        data-testid="category-filter"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="todas">Todas</option>
        {CATEGORIES.map((category) => (
          <option key={category} value={category}>
            {categoryLabel(category)}
          </option>
        ))}
      </select>
    </div>
  );
}

CategoryFilter.propTypes = {
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired
};
