import { products } from "./productsData";

export const ProductList = ({ onProductClick }) => {
  // onProductClick is a callback function passed from parent (Day3)
  // When user clicks a product, we call this callback with the product data
  // This keeps ProductList a "dumb" component that doesn't manage modal state
  // State management stays in Day3 (the parent), making it easier to manage multiple components

  return (
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-11/12 mx-auto py-8'>
      {products.map((product) => (
        <div
          key={product.id}
          onClick={() => onProductClick(product)}
          className='border border-gray-300 rounded-lg overflow-hidden shadow-md hover:shadow-xl hover:scale-105 cursor-pointer transition-all duration-300 bg-white'
        >
          {/* Product image */}
          <img
            src={product.imageUrl}
            alt={product.name}
            className='w-full h-48 object-cover'
          />

          {/* Product info */}
          <div className='p-4'>
            <h3 className='text-lg font-bold text-gray-800 truncate'>
              {product.name}
            </h3>
            <p className='text-sm text-gray-600 mb-2 line-clamp-2'>
              {product.description}
            </p>
            <div className='flex justify-between items-center'>
              <span className='text-xl font-bold text-green-600'>
                ${product.price}
              </span>
              <span className='text-xs bg-gray-200 text-gray-800 px-2 py-1 rounded'>
                {product.category}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
