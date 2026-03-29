import { createContext, useContext, useState } from "react";

const DripDetailModalContext = createContext();

export const useDripDetailModal = () => {
  const context = useContext(DripDetailModalContext);
  if (!context) {
    throw new Error("useDripDetailModal must be used within DripDetailModalProvider");
  }
  return context;
};

export const DripDetailModalProvider = ({ children }) => {
  const [categoryIdInModal, setCategoryIdInModal] = useState(null);
  const [selectedDripId, setSelectedDripId] = useState(null);

  const isDripModalOpen =
    categoryIdInModal != null || selectedDripId != null;

  const openCategoryDripsModal = (categoryId) => {
    setCategoryIdInModal(categoryId);
    setSelectedDripId(null);
  };

  const openDripDetail = (id) => {
    setSelectedDripId(id);
  };

  const backToCategoryDrips = () => {
    setSelectedDripId(null);
  };

  const closeDripDetail = () => {
    setCategoryIdInModal(null);
    setSelectedDripId(null);
  };

  return (
    <DripDetailModalContext.Provider
      value={{
        categoryIdInModal,
        selectedDripId,
        isDripModalOpen,
        openCategoryDripsModal,
        openDripDetail,
        backToCategoryDrips,
        closeDripDetail,
      }}
    >
      {children}
    </DripDetailModalContext.Provider>
  );
};
