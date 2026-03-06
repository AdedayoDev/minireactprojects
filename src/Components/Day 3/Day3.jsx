import { useState } from "react";
import { ProductList } from "./ProductList";
import { ProductModal } from "./ProductModal";

export const Day3 = () => {
  // selectedProduct holds the currently selected product object
  // null means no product is selected — prevents rendering broken modal
  // We could also use an empty object {}, but null is clearer for "nothing selected" state
  const [selectedProduct, setSelectedProduct] = useState(null);

  // isModalOpen controls whether modal is visible
  // true = show modal, false = hide modal
  // We could combine this with selectedProduct (if selectedProduct exists, show modal),
  // but separating them gives explicit control over visibility
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Called when user clicks a product in the ProductList
  // Sets the selected product and opens the modal
  const handleProductClick = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  // Called when user closes the modal (via button, overlay, or Esc key)
  // Clears selected product and hides modal
  // We reset both to ensure clean state — next time you open modal, nothing lingers
  const handleCloseModal = () => {
    setSelectedProduct(null);
    setIsModalOpen(false);
  };

  return (
    <div className='min-h-screen bg-gray-50'>
      {/* Pass callback to ProductList so it can notify parent when product is clicked */}
      <ProductList onProductClick={handleProductClick} />

      {/* Only render modal if it's open and a product is selected */}
      {/* Conditional rendering prevents unnecessary DOM elements and improves performance */}
      {isModalOpen && (
        <ProductModal product={selectedProduct} onClose={handleCloseModal} />
      )}
    </div>
  );
};


