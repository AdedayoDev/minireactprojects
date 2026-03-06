import { useEffect } from "react";

export const ProductModal = ({ product, onClose }) => {
  // Listen for Esc key press to close modal
  // useEffect because we need side effect (event listener) tied to component lifecycle
  // Dependency array [onClose] means re-attach listener if onClose function changes
  // This ensures keyboard navigation works reliably
  // Hooks MUST be called before early returns — that's why it's at the top
  useEffect(() => {
    const handleEscKey = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEscKey);
    return () => window.removeEventListener("keydown", handleEscKey);
  }, [onClose]);

  // If product is null, don't render anything
  // product is null initially because no product is selected yet
  // This prevents showing an empty/broken modal on first render
  if (!product) return null;

  return (
    <div
      className='fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50'
      onClick={onClose}
      role='dialog'
      aria-modal='true'
      aria-labelledby='modal-title'
    >
      {/* Stop click propagation so clicking inside modal doesn't close it */}
      {/* stopPropagation prevents the click from bubbling to the overlay */}
      <div
        className='bg-white rounded-lg shadow-2xl max-w-2xl w-11/12 p-8 max-h-screen overflow-y-auto'
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with close button */}
        <div className='flex justify-between items-start mb-6'>
          <h2 id='modal-title' className='text-3xl font-bold'>
            {product.name}
          </h2>
          <button
            onClick={onClose}
            className='text-2xl font-bold text-gray-500 hover:text-gray-800 transition'
            aria-label='Close modal'
          >
            ✕
          </button>
        </div>

        {/* Product image */}
        <img
          src={product.imageUrl}
          alt={product.name}
          className='w-full h-80 object-cover rounded-lg mb-6'
        />

        {/* Price and category */}
        <div className='flex justify-between items-center mb-4'>
          <span className='text-3xl font-bold text-green-600'>
            ${product.price}
          </span>
          <span className='bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold'>
            {product.category}
          </span>
        </div>

        {/* Description */}
        <p className='text-gray-700 text-lg mb-8 leading-relaxed'>
          {product.description}
        </p>

        {/* Action buttons */}
        <div className='flex gap-4'>
          <button
            onClick={onClose}
            className='flex-1 bg-gray-300 hover:bg-gray-400 text-black font-bold py-3 rounded-lg transition'
          >
            Close
          </button>
          <button className='flex-1 bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-lg transition'>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};
