const API_BASE_URL = 'https://api.escuelajs.co/api/v1';

export const fetchProducts = async (category = null) => {
  try {
    const url = category 
      ? `${API_BASE_URL}/products?categoryId=${category}&limit=20`
      : `${API_BASE_URL}/products?limit=20`;
    const response = await fetch(url);
    const data = await response.json();
    return data.map(product => ({
      id: product.id,
      title: product.title,
      price: product.price,
      description: product.description,
      image: product.images?.[0] || 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg',
      category: product.category?.name || 'General',
      categoryId: product.category?.id
    }));
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
};

export const fetchCategories = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/categories`);
    const data = await response.json();
    return data.slice(0, 5); // Get first 5 categories
  } catch (error) {
    console.error('Error fetching categories:', error);
    return [];
  }
};

export const searchProducts = async (query) => {
  try {
    const response = await fetch(`${API_BASE_URL}/products?title=${encodeURIComponent(query)}&limit=20`);
    const data = await response.json();
    return data.map(product => ({
      id: product.id,
      title: product.title,
      price: product.price,
      description: product.description,
      image: product.images?.[0] || 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg',
      category: product.category?.name || 'General',
      categoryId: product.category?.id
    }));
  } catch (error) {
    console.error('Error searching products:', error);
    return [];
  }
};
export const fetchProductById = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/products/${id}`);
    const product = await response.json();
    return {
      id: product.id,
      title: product.title,
      price: product.price,
      description: product.description,
      image: product.images?.[0] || 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg',
      images: product.images?.slice(0, 4) || ['https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg'],
      category: product.category?.name || 'General',
      categoryId: product.category?.id
    };
  } catch (error) {
    console.error('Error fetching product:', error);
    return null;
  }
};