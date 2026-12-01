import type { Product, ProductReview } from '../types';

export function getProductRating(product: Product, reviews: ProductReview[]) {
  const productReviews = reviews.filter((review) => review.productId === product.id);
  const count = product.ratingCount + productReviews.length;
  const total = product.rating * product.ratingCount
    + productReviews.reduce((sum, review) => sum + review.rating, 0);

  return {
    count,
    rating: count ? Math.round((total / count) * 10) / 10 : 0,
  };
}
