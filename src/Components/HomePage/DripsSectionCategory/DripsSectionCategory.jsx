import "./DripsSectionCategory.scss";
import { BsChevronRight } from "react-icons/bs";

const DripsSectionCategory = ({
  categories,
  selectedCategoryId,
  onSelectCategory,
}) => {
  return (
    <div className="drip-category-picker">
      <div className="drip-category-picker__grid">
        {categories.map((cat) => {
          const isSelected = cat.id === selectedCategoryId;
          return (
            <button
              key={cat.id}
              type="button"
              className={`drip-category-picker__btn${isSelected ? " drip-category-picker__btn--active" : ""}`}
              onClick={() => onSelectCategory(cat.id)}
              aria-pressed={isSelected}
            >
              <span className="drip-category-picker__label">{cat.title}</span>
              <span className="drip-category-picker__chevron-wrap" aria-hidden="true">
                <BsChevronRight className="drip-category-picker__chevron" />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default DripsSectionCategory;
