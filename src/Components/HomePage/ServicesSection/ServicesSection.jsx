import "./ServicesSection.scss";
import DripsSectionCategory from "../DripsSectionCategory/DripsSectionCategory";
import { dripCategories } from "../../../Datasets/dripsDataset";
import { useDripDetailModal } from "../../../Context/DripDetailModalContext";

const ServicesSection = () => {
  const { openCategoryDripsModal, categoryIdInModal } = useDripDetailModal();

  return (
    <section id="services" className="services-section services-section--drip-menu">
      <div className="services-wrapper">
        <div className="section-header section-header--drip-menu">
          <h1 className="section-title">Dubai’s best drip menu</h1>
          <p className="section-description">
            Discover premium IV drips and booster shots for energy, immunity,
            hydration, recovery, beauty, and daily wellness, safely delivered to
            your doorstep today.
          </p>
        </div>

        <DripsSectionCategory
          categories={dripCategories}
          selectedCategoryId={categoryIdInModal ?? ""}
          onSelectCategory={openCategoryDripsModal}
        />
      </div>
    </section>
  );
};

export default ServicesSection;
