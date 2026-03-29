import { useMemo } from "react";
import { FaWhatsapp } from "react-icons/fa";
import "../HomePage/ServicesSection/ServicesSection.scss";
import {
  drips,
  dripCategories,
} from "../../Datasets/dripsDataset";
import { useDripDetailModal } from "../../Context/DripDetailModalContext";

const WHATSAPP_HREF = "https://wa.me/971503890119";

const CategoryDripsModalContent = ({ categoryId }) => {
  const { openDripDetail } = useDripDetailModal();

  const activeCategory = useMemo(
    () => dripCategories.find((c) => c.id === categoryId),
    [categoryId]
  );

  const filteredDrips = useMemo(
    () => drips.filter((d) => d.categoryIds?.includes(categoryId)),
    [categoryId]
  );

  if (!activeCategory) return null;

  const handleDripClick = (dripId) => {
    openDripDetail(dripId);
  };

  return (
    <div className="services-section services-section--drip-menu services-section--drip-menu-modal category-drips-modal-inner">
      <div className="services-wrapper">
        <div className="category-drips-block">
          <div className="category-drips-header-bar">
            <h2 className="category-drips-header-title">
              {activeCategory.title}
            </h2>
          </div>
          <p className="category-drips-subtitle">{activeCategory.subtitle}</p>

          <div className="drips-container drips-container--filtered">
            <div className="drips-grid drips-grid--filtered">
              {filteredDrips.length === 0 && (
                <p className="category-drips-empty">
                  Drips for this category are coming soon.
                </p>
              )}
              {filteredDrips.map((drip) => (
                <div
                  key={drip.id}
                  className="drip-card"
                  onClick={() => handleDripClick(drip.id)}
                  style={{ cursor: "pointer" }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleDripClick(drip.id);
                    }
                  }}
                >
                  <div className="drip-image-wrapper">
                    <img
                      src={drip.image}
                      alt={drip.name.replace(" | ", " ")}
                      className="drip-image"
                    />
                  </div>
                  <div className="drip-content">
                    <h3 className="drip-name">
                      {drip.name.split(" | ").map((line, i) => (
                        <span key={i}>
                          {i > 0 && <br />}
                          {line}
                        </span>
                      ))}
                    </h3>
                    <div className="drip-pricing">
                      <span className="drip-current-price">
                        <span className="drip-price-currency">AED</span>{" "}
                        {drip.currentPrice}
                      </span>
                      <span className="drip-original-price">
                        {drip.originalPrice}
                      </span>
                    </div>
                    <button
                      type="button"
                      className="btn drip-book-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDripClick(drip.id);
                      }}
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <a
            href={WHATSAPP_HREF}
            className="services-whatsapp-cta"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaWhatsapp className="services-whatsapp-cta__icon" aria-hidden />
            Book instantly via WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};

export default CategoryDripsModalContent;
