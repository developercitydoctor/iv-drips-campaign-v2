import { useEffect, useCallback } from "react";
import { IoArrowBack } from "react-icons/io5";
import DripDetail from "./DripDetail";
import CategoryDripsModalContent from "./CategoryDripsModalContent";
import { useDripDetailModal } from "../../Context/DripDetailModalContext";
import "./DripDetailModal.scss";

const DripDetailModal = () => {
  const {
    selectedDripId,
    categoryIdInModal,
    isDripModalOpen,
    closeDripDetail,
    backToCategoryDrips,
  } = useDripDetailModal();

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === "Escape") closeDripDetail();
    },
    [closeDripDetail]
  );

  useEffect(() => {
    if (!isDripModalOpen) return undefined;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    requestAnimationFrame(() => {
      document.querySelector(".drip-detail-modal-overlay")?.scrollTo(0, 0);
    });
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isDripModalOpen, selectedDripId, categoryIdInModal, handleKeyDown]);

  if (!isDripModalOpen) return null;

  const showCategoryList =
    categoryIdInModal != null && selectedDripId == null;
  const showDripDetail = selectedDripId != null;
  const showBackToCategory =
    showDripDetail && categoryIdInModal != null;

  return (
    <div
      className="drip-detail-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={showDripDetail ? "IV drip details" : "IV drips by category"}
    >
      <button
        type="button"
        className="drip-detail-modal-close"
        onClick={closeDripDetail}
        aria-label="Close"
      >
        ×
      </button>
      {showBackToCategory && (
        <button
          type="button"
          className="drip-detail-modal-back"
          onClick={backToCategoryDrips}
          aria-label="Back to category list"
        >
          <IoArrowBack className="drip-detail-modal-back__icon" aria-hidden />
        </button>
      )}
      <div
        className="drip-detail-modal-inner"
        onClick={(e) => e.stopPropagation()}
      >
        {showDripDetail ? (
          <DripDetail dripId={selectedDripId} variant="modal" />
        ) : showCategoryList ? (
          <CategoryDripsModalContent categoryId={categoryIdInModal} />
        ) : null}
      </div>
    </div>
  );
};

export default DripDetailModal;
