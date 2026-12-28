import { useState, useMemo, useEffect } from "react";
import { useParams, Link, useNavigate, useLocation } from "react-router-dom";
import { Helmet } from "@/lib/helmet-compat";
import { useShopifyProduct } from "@/hooks/useShopifyProduct";
import { useShopifyCollectionProducts, shopifyToLocalProduct } from "@/hooks/useShopifyProducts";
import { collectionMapping, brandPath } from "@/data/collectionPages";
import { productTitle, productDescription, productCollection, relatedProducts, isClothing, CLOTHING_FINAL_SALE } from "@/lib/productSeo";
import { useWholesaleProductPrice } from "@/hooks/useWholesaleProductPrice";
import { useCart } from "@/hooks/useCart";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/home/ProductCard";
import ProductRecipes from "@/components/product/ProductRecipes";
import { ProductReviews, ProductReviewBadge, useJudgeMeReviews } from "@/components/product/ProductReviews";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ShoppingBag, Loader2, ChevronLeft, ChevronRight } from "lucide-react";
import textureCream from "@/assets/texture-cream.webp";
import stampGold from "@/assets/stamp-gold.svg";
import StaticShell from "@/components/StaticShell";
import logoSecondaryGold from "@/assets/logo-mm-stacked-gold.webp";
import { 
  SITE_NAME, 
  SITE_URL, 
  getCanonicalUrl,
  generateProductSchema,
  generateBreadcrumbSchema
} from "@/lib/seo";

// Staff Pick brands - curated brand list
const STAFF_PICK_BRANDS = [
  "glen dochus", "sentia", "kava haven", "dromme", "drømme", "ceybon", 
  "bolle", "sovi", "beaglepuss", "below brew", "trip", "curious elixirs", "higher ground"
];

const ProductPage = () => {
  const { handle } = useParams<{ handle: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const { data: product, isLoading, error } = useShopifyProduct(handle || "");
  const { data: wholesalePrice, isWholesale } = useWholesaleProductPrice(handle || "");
  const { addToCart, isLoading: isAddingToCart } = useCart();
  const [currentPage, setCurrentPage] = useState(0);
  const PRODUCTS_PER_PAGE = 8;
  const TOTAL_PAGES = 3;

  // Check if product is from a Staff Pick brand
  const isStaffPickBrand = useMemo(() => {
    if (!product) return false;
    const nameLC = product.name?.toLowerCase() || "";
    const vendorLC = product.raw?.vendor?.toLowerCase() || "";
    return STAFF_PICK_BRANDS.some(brand => 
      nameLC.includes(brand) || vendorLC.includes(brand)
    );
  }, [product]);

  // Judge.me reviews: external_id is the numeric Shopify product id.
  const externalId = product?.id ? String(product.id).split("/").pop() || "" : "";

  // Brand (Shopify vendor) → links to the brand collection (/collections/brand/:brand).
  const brand = (product?.raw?.vendor || "").trim();

  // Review rating from Judge.me (fetched via the shared hook) folded into our
  // Product schema, single source of truth for the star snippet. Null until
  // there are real reviews, so no fake aggregateRating.
  const jmReviews = useJudgeMeReviews(externalId);
  const jmRating = jmReviews && jmReviews.count > 0
    ? { average: jmReviews.avg, count: jmReviews.count }
    : null;

  // "More to Discover": the same brand first, then the same kind of drink.
  const category = productCollection(product?.category);
  const relatedHandle = product ? collectionMapping[category.slug]?.shopifyHandle || "non-alcoholic-ready-to-drinks" : "";
  const { data: relatedData } = useShopifyCollectionProducts(relatedHandle, 100);

  const moreProducts = useMemo(() => {
    if (!relatedData?.products) return [];
    return relatedProducts(
      { handle: handle || "", vendor: product?.raw?.vendor, productType: product?.category },
      relatedData.products,
      PRODUCTS_PER_PAGE * TOTAL_PAGES
    ).map(shopifyToLocalProduct);
  }, [relatedData, handle, product]);

  // Get current page of products
  const currentProducts = useMemo(() => {
    const start = currentPage * PRODUCTS_PER_PAGE;
    return moreProducts.slice(start, start + PRODUCTS_PER_PAGE);
  }, [moreProducts, currentPage]);

  const hasNextPage = (currentPage + 1) * PRODUCTS_PER_PAGE < moreProducts.length;
  const hasPrevPage = currentPage > 0;

  // Get the first available variant ID for adding to cart
  const availableVariant = product?.variants?.find((v: { availableForSale: boolean }) => v.availableForSale);
  const firstVariantId = availableVariant?.id;
  
  // Check if product is sold out
  const isSoldOut = product ? !product.variants?.some((v: { availableForSale: boolean }) => v.availableForSale) : false;

  const handleAddToCart = async () => {
    if (firstVariantId && !isSoldOut) {
      await addToCart(firstVariantId);
    }
  };

  if (isLoading) {
    return (
      <StaticShell
        fallback={
          <div className="min-h-screen bg-cream flex items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-gold" />
          </div>
        }
      />
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-cream brand-type">
        <Header />
        <main className="container mx-auto px-4 py-20 text-center">
          <Helmet>
            <title>We don't carry this one anymore | Monday Morning</title>
            <meta name="robots" content="noindex" />
          </Helmet>
          <h1 className="font-serif text-3xl text-forest mb-4">We don't carry this one anymore</h1>
          <p className="font-sans text-forest/70 mb-6">Drinks come and go. Here's what's on the shelf now.</p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 font-sans text-forest underline underline-offset-4">
            <Link to="/collections/na-beer" className="hover:text-gold">NA Beer</Link>
            <Link to="/collections/wine-alternatives" className="hover:text-gold">NA Wine</Link>
            <Link to="/collections/spirit-alternatives" className="hover:text-gold">NA Spirits</Link>
            <Link to="/collections/functional" className="hover:text-gold">Functional</Link>
            <Link to="/collections/all" className="hover:text-gold">Everything</Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // SEO data
  const seoInput = { title: product.name, vendor: brand, productType: product.category, description: product.description };
  const pageTitle = productTitle(seoInput);
  const pageDescription = productDescription(seoInput);
  const canonicalUrl = getCanonicalUrl(`/product/${handle}`);
  const ogImage = product.image || `${SITE_URL}/og-monday-morning.png`;

  const productSchema = {
    ...generateProductSchema({
      name: product.name,
      description: product.description,
      image: product.image,
      price: product.price,
      category: product.category,
      handle: handle || "",
      vendor: brand,
      available: !isSoldOut
    }),
    // Real review data from Judge.me → Google star snippet. Omitted until
    // there is at least one review so we never emit an empty rating.
    ...(jmRating
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: jmRating.average,
            reviewCount: jmRating.count,
          },
        }
      : {}),
  };

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: SITE_URL },
    { name: category.name, url: `${SITE_URL}/collections/${category.slug}` },
    { name: product.name, url: canonicalUrl }
  ]);

  return (
    <div className="min-h-screen bg-cream brand-type">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:type" content="product" />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:site_name" content={SITE_NAME} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content={ogImage} />
        <script type="application/ld+json">{JSON.stringify(productSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>
      <Header />
      
      <main className="relative overflow-hidden">
        {/* Background texture */}
        <div 
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{ backgroundImage: `url(${textureCream})`, backgroundSize: 'cover' }}
        />
        
        {/* Watermark stamp */}
        <div className="absolute top-20 right-0 w-[30rem] opacity-[0.03] pointer-events-none translate-x-1/3">
          <img src={stampGold} alt="" className="w-full" />
        </div>

        <div className="container mx-auto px-4 lg:px-8 xl:px-12 pt-24 lg:pt-32 pb-6 lg:pb-12 relative z-10">
          {/* Breadcrumb */}
          <Link
            to={isWholesale ? "/wholesale-catalog" : "/shop"}
            onClick={(e) => {
              // If they came from within the site (e.g. the Wine collection),
              // go back to that exact page instead of the generic shop. The
              // href stays as a real fallback for direct visits / new tabs.
              if (!isWholesale && location.key !== "default") {
                e.preventDefault();
                navigate(-1);
              }
            }}
            className="inline-flex items-center gap-2 text-forest/70 hover:text-forest transition-colors mb-8 lg:mb-10 font-sans text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            {isWholesale ? "Back to Wholesale Products" : "Back to Shop"}
          </Link>

          {/* Product Section */}
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 mb-16 lg:mb-24 items-start">
            {/* Product Image */}
            <div className="relative w-full max-w-lg mx-auto lg:mx-0">
              <div className="aspect-square bg-white border-2 border-forest overflow-hidden shadow-card relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain p-6"
                />
                {/* Logo watermark on product image */}
                <div className="absolute bottom-3 right-3 opacity-75 pointer-events-none">
                  <img 
                    src={logoSecondaryGold} 
                    alt="" 
                    className="w-16 h-auto"
                  />
                </div>
              </div>
              {(product.badge || isSoldOut || isStaffPickBrand) && (
                <Badge className={`absolute top-3 left-3 font-sans text-xs font-bold border-0 shadow-md ${
                  isSoldOut 
                    ? "bg-muted text-muted-foreground" 
                    : "bg-gold text-forest-deep"
                }`}>
                  {isSoldOut ? "Sold Out" : isStaffPickBrand ? "Staff Pick" : product.badge}
                </Badge>
              )}
              {/* Decorative offset */}
              <div className="absolute -bottom-3 -right-3 w-full h-full bg-gold/20 -z-10" />
            </div>

            {/* Product Info */}
            <div className="flex flex-col lg:pt-4">
              <span className="font-sans text-xs uppercase tracking-[0.2em] text-gold mb-3">
                {product.category}
              </span>
              
              <h1 className="font-serif text-3xl lg:text-4xl xl:text-5xl font-bold text-forest mb-4 leading-tight">
                {product.name}
              </h1>

              <ProductReviewBadge externalId={externalId} />

              {product.tagline && (
                <p className="font-serif text-lg lg:text-xl italic text-forest/60 mb-6 leading-snug">
                  "{product.tagline}"
                </p>
              )}
              
              {brand && (
                <Link
                  to={brandPath(brand)}
                  className="group mb-2 inline-flex w-fit items-center gap-1.5 font-sans text-sm text-forest/70 transition-colors hover:text-gold"
                >
                  Shop all{" "}
                  <span className="font-semibold text-forest transition-colors group-hover:text-gold">
                    {brand}
                  </span>
                  <ChevronRight className="h-4 w-4 opacity-50 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                </Link>
              )}
              <Link
                to={`/collections/${category.slug}`}
                className="group mb-6 inline-flex w-fit items-center gap-1.5 font-sans text-sm text-forest/70 transition-colors hover:text-gold"
              >
                See more{" "}
                <span className="font-semibold text-forest transition-colors group-hover:text-gold">
                  {category.name}
                </span>
                <ChevronRight className="h-4 w-4 opacity-50 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
              </Link>

              <p className="font-sans text-base text-muted-foreground leading-relaxed mb-8 max-w-xl">
                {product.description}
              </p>

              {/* Price & CTA */}
              <div className="mb-6">
                {/* F&B Pricing for wholesale customers */}
                {isWholesale && wholesalePrice?.hasFBPricing ? (
                  <div className="space-y-1">
                    {wholesalePrice.retailPrice > 0 && (
                      <span className="font-sans text-lg text-muted-foreground line-through block">
                        ${wholesalePrice.retailPrice.toFixed(2)}
                      </span>
                    )}
                    <div className="flex items-center gap-3">
                      <span className="font-sans text-2xl lg:text-3xl font-bold text-forest">
                        ${wholesalePrice.wholesalePrice.toFixed(2)}
                      </span>
                      <Badge className="bg-gold text-forest-deep font-sans text-xs font-bold border-0">
                        F&B Pricing
                      </Badge>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-4">
                    <span className="font-sans text-2xl lg:text-3xl font-bold text-forest">
                      ${product.price.toFixed(2)}
                    </span>
                    {product.compareAtPrice && (
                      <span className="font-sans text-lg text-muted-foreground line-through">
                        ${product.compareAtPrice.toFixed(2)}
                      </span>
                    )}
                  </div>
                )}
              </div>

              <Button 
                size="lg" 
                onClick={handleAddToCart}
                disabled={isAddingToCart || isSoldOut}
                className={`w-full lg:w-auto font-sans text-sm font-semibold uppercase tracking-wider px-10 py-5 gap-2 ${
                  isSoldOut 
                    ? "bg-muted text-muted-foreground cursor-not-allowed" 
                    : "bg-forest text-cream hover:bg-forest-light"
                }`}
              >
                {isAddingToCart ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : isSoldOut ? (
                  "Sold Out"
                ) : (
                  <>
                    <ShoppingBag className="h-5 w-5" />
                    Add to Cart
                  </>
                )}
              </Button>

              {isClothing(product.category, product.name) && (
                <p className="mt-4 max-w-xl font-sans text-sm leading-relaxed text-muted-foreground [text-wrap:pretty]">
                  {CLOTHING_FINAL_SALE}{" "}
                  <Link to="/returns" className="text-forest underline underline-offset-2 hover:text-gold">
                    See our returns policy
                  </Link>
                </p>
              )}
            </div>
          </div>

          {/* Customer Reviews (Judge.me) */}
          <ProductReviews externalId={externalId} productTitle={product.name} />

          {/* AI-Generated Recipes Section */}
          <ProductRecipes
            productHandle={handle || ""} 
            productName={product.name}
            productImage={product.image}
            productPrice={product.price}
            productVariantId={firstVariantId}
            productCategory={product.category}
            productDescription={product.description}
          />

          {/* More to Explore Section */}
          {currentProducts.length > 0 && (
            <section className="border-t-2 border-forest/10 pt-12 lg:pt-20">
              <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-8 lg:mb-12">
                <div>
                  <span className="font-sans text-xs uppercase tracking-[0.3em] text-gold mb-2 block">
                    Keep Exploring
                  </span>
                  <h2 className="font-serif text-3xl lg:text-4xl text-forest">
                    More to Discover
                  </h2>
                </div>

                {/* Pagination controls */}
                <div className="flex items-center gap-4">
                  <span className="font-sans text-sm text-muted-foreground">
                    Page {currentPage + 1} of {Math.min(TOTAL_PAGES, Math.ceil(moreProducts.length / PRODUCTS_PER_PAGE))}
                  </span>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setCurrentPage((p) => p - 1)}
                      disabled={!hasPrevPage}
                      className="border-2 border-forest text-forest hover:bg-forest hover:text-cream disabled:opacity-30"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setCurrentPage((p) => p + 1)}
                      disabled={!hasNextPage}
                      className="border-2 border-forest text-forest hover:bg-forest hover:text-cream disabled:opacity-30"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Product Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8">
                {currentProducts.map((p) => (
                  <ProductCard key={p.id} product={p} showProductOnly />
                ))}
              </div>

              {/* Page indicator dots */}
              <div className="flex justify-center gap-2 mt-8">
                {Array.from({ length: Math.min(TOTAL_PAGES, Math.ceil(moreProducts.length / PRODUCTS_PER_PAGE)) }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentPage(i)}
                    className={`h-2 rounded-full transition-all ${
                      i === currentPage ? "w-6 bg-gold" : "w-2 bg-forest/20 hover:bg-forest/40"
                    }`}
                    aria-label={`Go to page ${i + 1}`}
                  />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProductPage;
