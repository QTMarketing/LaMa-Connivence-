/**
 * Named campaign slots. Orange product-ad lock — see ART_DIRECTION.md.
 * Price and type live in CSS — never baked into these files.
 */
export const CAMPAIGN = {
  homeHero: '/campaign/ad-mixmatch-16x9.webp',
  innerBand: '/campaign/inner-grill-21x9.webp',
  innerCoffee: '/campaign/inner-coffee-21x9.webp',
  innerDrinks: '/campaign/inner-drinks-21x9.webp',
  storefront: '/campaign/inner-storefront-21x9.webp',
  services: '/campaign/cut-services-brand.png',
  about: '/campaign/unsplash-about.jpg',
  carwash: '/campaign/unsplash-carwash.jpg',
  rewards: '/campaign/rewards-gift-burst.png',
  rewardsIllustration: '/campaign/rewards-unbox.png',
  sausage: '/campaign/unsplash-sausage.webp',
  cheddar: '/campaign/unsplash-cheddar.webp',
  taquito: '/campaign/cut-crispitos.webp',
  tornado: '/campaign/ad-tornado-16x9.webp',
  frank: '/campaign/unsplash-sausage.webp',
  bites: '/campaign/cut-rollerbites.webp',
  pizza: '/campaign/promo-pizza-solo.webp',
  coffee: '/campaign/promo-coffee-brand.webp',
  drinks: '/campaign/promo-drinks-solo.webp',
  combo: '/campaign/promo-combo-solo.webp',
  promoComboHz: '/campaign/promo-combo-hz.webp',
  promoBlobCoffee: '/campaign/promo-blob-coffee.webp',
  promoBlobDrinks: '/campaign/promo-blob-drinks.webp',
  snacks: '/campaign/card-taquito-16x9.webp',
  community: '/campaign/ad-community-16x9.webp',
  // Transparent product cutouts for CategoryBand (Wawa grammar). These are the three
  // products that had NO correct artwork: Crispitos, Rollerbites and the Bahama Mama
  // smoked sausage were all showing a tornado or a hot dog instead.
  cutCrispitos: '/campaign/cut-crispitos.webp',
  cutRollerbites: '/campaign/cut-rollerbites.webp',
  cutSausage: '/campaign/cut-sausage.webp',
  // Category cutouts — the image must follow the page title. The drinks band was
  // showing rollerbites, which is the same mismatch the deal cards had.
  cutDrinks: '/campaign/cut-drinks.webp',
  cutCoffee: '/campaign/cut-coffee.webp',
  cutSnacks: '/campaign/cut-snacks.webp',
  cutGrocery: '/campaign/cut-grocery.webp',
} as const;

/** Older product shots saved as JPG or PNG. Stored rows keep those paths. */
const PRODUCT_IMAGE_WEBP: Record<string, string> = {
  '/campaign/unsplash-sausage.jpg': '/campaign/unsplash-sausage.webp',
  '/campaign/unsplash-cheddar.jpg': '/campaign/unsplash-cheddar.webp',
  '/campaign/promo-pizza-solo.png': '/campaign/promo-pizza-solo.webp',
  '/campaign/promo-coffee-brand.png': '/campaign/promo-coffee-brand.webp',
  '/campaign/promo-drinks-solo.png': '/campaign/promo-drinks-solo.webp',
  '/campaign/promo-combo-solo.png': '/campaign/promo-combo-solo.webp',
  '/foo/burger.jpg': '/foo/burger.webp',
  '/foo/coke.jpg': '/foo/coke.webp',
  '/foo/coke-sixpack.png': '/foo/coke-sixpack.webp',
  '/foo/coffee.jpg': '/foo/coffee.webp',
  '/brands/red-bull.png': '/brands/red-bull.webp',
  '/brands/celsius.png': '/brands/celsius.webp',
  '/brands/alani-nu.png': '/brands/alani-nu.webp',
  '/brands/pepsi.jpg': '/brands/pepsi.webp',
  '/photos/red.png': '/photos/red.webp',
  '/photos/c.png': '/photos/c.webp',
  '/prommo.png': '/prommo.webp',
};

/** Serve the WebP product shot when a stored path still points at the older file. */
export function productImageWebp(src: string): string {
  return PRODUCT_IMAGE_WEBP[src] ?? src;
}
