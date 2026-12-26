import React, { useMemo } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { Helmet } from "@/lib/helmet-compat";
import { ArrowLeft, Loader2 } from "lucide-react";
import {
  COLLECTION_ALIASES,
  collectionMapping,
  vibeCollections,
  collectionSeo,
  collectionFaqs,
  brandSeo,
  brandSlug,
  selectBrandProducts,
  selectVibeProducts,
  isDrinkListing,
} from "@/data/collectionPages";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/home/ProductCard";
import { Button } from "@/components/ui/button";
import { collections } from "@/data/products";
import { useShopifyCollectionProducts, useShopifyProducts, useShopifyAllProducts, shopifyToLocalProduct } from "@/hooks/useShopifyProducts";
import textureCream from "@/assets/texture-cream.webp";
import stampGold from "@/assets/stamp-gold.svg";
import { 
  SITE_NAME, 
  SITE_URL, 
  DEFAULT_OG_IMAGE,
  truncateForSEO,
  withBrand,
  getCanonicalUrl,
  generateCollectionSchema,
  generateBreadcrumbSchema
} from "@/lib/seo";

const CollectionPage = () => {
  const { slug, brand } = useParams<{ slug?: string; brand?: string }>();
  
  // Determine the effective slug - use slug or decode brand
  const effectiveSlug = slug || "";
  const isBrandFilter = !!brand;
  const brandParam = brand ? decodeURIComponent(brand).replace(/-/g, ' ') : "";

  const isBestSellers = effectiveSlug === "best-sellers";
  const isVibeCollection = effectiveSlug ? vibeCollections[effectiveSlug] !== undefined : false;
  
  // Get Shopify collection handle from our slug
  const collectionInfo = effectiveSlug ? collectionMapping[effectiveSlug] : null;
  const vibeInfo = effectiveSlug ? vibeCollections[effectiveSlug] : null;
  const shopifyHandle = collectionInfo?.shopifyHandle || effectiveSlug || "";
  
  // Fetch products directly from Shopify
  // Best Sellers: fetch more (50) to account for filtered non-tracked items, then limit to top 20
  const bestSellersQuery = useShopifyProducts(50, { sortKey: "BEST_SELLING" });
  const collectionQuery = useShopifyCollectionProducts(shopifyHandle, 100);
  const allProductsQuery = useShopifyAllProducts({ sortKey: "BEST_SELLING" });

  // Determine which data source to use - brand filter and vibe collections need all products
  const needsAllProducts = isBrandFilter || isVibeCollection;
  
  // For Best Sellers, limit to top 20 after fetching (since some may be filtered out as non-tracked)
  const bestSellersProducts = useMemo(() => {
    return (bestSellersQuery.data || []).slice(0, 20);
  }, [bestSellersQuery.data]);
  
  const data = isBestSellers
    ? { products: bestSellersProducts }
    : needsAllProducts
    ? { products: allProductsQuery.data || [] }
    : collectionQuery.data;

  const isLoading = isBestSellers 
    ? bestSellersQuery.isLoading 
    : needsAllProducts 
    ? allProductsQuery.isLoading 
    : collectionQuery.isLoading;
  const error = isBestSellers 
    ? bestSellersQuery.error 
    : needsAllProducts 
    ? allProductsQuery.error 
    : collectionQuery.error;
  
  // Get local collection meta for fallback
  const collectionMeta = collections.find(c => c.id === slug);
  
  // Convert and filter Shopify products
  const displayProducts = useMemo(() => {
    let products = (data as any)?.products?.map(shopifyToLocalProduct) || [];
    
    // Filter out non-beverage items
    products = products.filter((p: any) => isDrinkListing(p.name));

    if (isBrandFilter && brandParam) products = selectBrandProducts(products, brandParam);
    if (isVibeCollection) products = selectVibeProducts(products, effectiveSlug);
    
    // Staff Picks: only from curated brand list
    const staffPickBrands = [
      "glen dochus", "sentia", "kava haven", "dromme", "drømme", "ceybon", 
      "bolle", "sovi", "beaglepuss", "below brew", "trip", "curious elixirs", "higher ground"
    ];
    
    const staffPickIndices = new Set<number>();
    const bestSellerIndices = new Set<number>();
    const numStaffPicks = Math.max(1, Math.floor(products.length * 0.15));
    // Real best sellers: the top 20 by sales.
    const topIds = new Set(bestSellersProducts.map((p) => p.id));
    
    // Use product IDs to create deterministic "random" picks
    products.forEach((product: any, index: number) => {
      const hash = product.id.split('').reduce((a: number, b: string) => ((a << 5) - a) + b.charCodeAt(0), 0);
      const mod = Math.abs(hash) % 10;
      
      // Check if product is from a staff pick brand
      const nameLC = product.name.toLowerCase();
      const vendorLC = (product.vendor || "").toLowerCase();
      const isFromStaffPickBrand = staffPickBrands.some(brand => 
        nameLC.includes(brand) || vendorLC.includes(brand)
      );
      
      if (topIds.has(product.id)) {
        bestSellerIndices.add(index);
      } else if (mod <= 2 && staffPickIndices.size < numStaffPicks && !bestSellerIndices.has(index) && isFromStaffPickBrand) {
        staffPickIndices.add(index);
      }
    });
    
    return products.map((product: any, index: number) => ({
      ...product,
      badge: bestSellerIndices.has(index) 
        ? "Best Seller" 
        : staffPickIndices.has(index) 
          ? "Staff Pick" 
          : product.badge
    }));
  }, [data, bestSellersProducts, isVibeCollection, effectiveSlug, isBrandFilter, brandParam]);

  // Show the brand the way the brand writes it ("Dr. Lo"), not the way the URL does.
  const vendorMatch = isBrandFilter
    ? displayProducts.find((p: any) => brandSlug(p.vendor || "").toLowerCase() === decodeURIComponent(brand || "").toLowerCase())
    : undefined;
  const brandName = (vendorMatch as any)?.vendor || brandParam;

  // SEO data: copy lives in src/data/collectionPages.ts, shared with the static pages.
  const collectionTitle = isBrandFilter 
    ? brandName 
    : vibeInfo?.title || collectionInfo?.title || collectionMeta?.name || "Collection";
  const pageSeo = isBrandFilter
    ? brandSeo(brandName, displayProducts.length)
    : collectionSeo[effectiveSlug] || {
        h1: collectionTitle,
        title: `${collectionTitle} Non-Alcoholic Drinks`,
        metaDescription: collectionMeta?.description || `Shop ${collectionTitle.toLowerCase()} non-alcoholic drinks at Monday Morning in San Diego or online.`,
        intro: collectionMeta?.description || "Explore our curated selection.",
      };
  const collectionDescription = pageSeo.metaDescription;
  const pageTitle = withBrand(pageSeo.title);
  const pageDescription = truncateForSEO(collectionDescription, 155);
  const canonicalUrl = getCanonicalUrl(isBrandFilter ? `/collections/brand/${encodeURIComponent(brandSlug(brandName))}` : `/collections/${slug}`);
  
  const collectionSchema = generateCollectionSchema({
    name: collectionTitle,
    description: collectionDescription,
    url: canonicalUrl,
    products: displayProducts.slice(0, 10).map(p => ({
      name: p.name,
      url: `${SITE_URL}/product/${p.handle}`,
      image: p.image
    }))
  });

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: SITE_URL },
    { name: isBrandFilter ? "Brands" : "Collections", url: `${SITE_URL}/shop` },
    { name: collectionTitle, url: canonicalUrl }
  ]);

  const faqItems = isBrandFilter ? [] : collectionFaqs(effectiveSlug, displayProducts as any);
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  if (slug && COLLECTION_ALIASES[slug]) return <Navigate to={`/collections/${COLLECTION_ALIASES[slug]}`} replace />;

  return (
    <div className="min-h-screen bg-cream brand-type">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <link rel="canonical" href={canonicalUrl} />
        
        {/* Open Graph */}
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content={DEFAULT_OG_IMAGE} />
        <meta property="og:site_name" content={SITE_NAME} />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content={DEFAULT_OG_IMAGE} />
        
        {/* JSON-LD Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify(collectionSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>
        {faqItems.length > 0 && (
          <script type="application/ld+json">
            {JSON.stringify(faqSchema)}
          </script>
        )}
      </Helmet>

      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative py-16 lg:py-24 bg-cream text-forest overflow-hidden">
          {/* Background texture */}
          <div
            className="absolute inset-0 opacity-40 pointer-events-none"
            style={{ backgroundImage: `url(${textureCream})`, backgroundSize: 'cover' }}
          />

          {/* Decorative stamp */}
          <div className="absolute -top-20 -right-20 w-64 lg:w-96 opacity-[0.05] pointer-events-none">
            <img src={stampGold} alt="" className="w-full h-full" />
          </div>
          
          <div className="container mx-auto px-4 lg:px-8 relative z-10">
            {/* Visible breadcrumbs */}
            <nav aria-label="breadcrumb" className="mb-6">
              <ol className="flex flex-wrap items-center gap-2 font-sans text-xs uppercase tracking-wider text-forest/50">
                <li><Link to="/" className="hover:text-gold transition-colors">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link to="/shop" className="hover:text-gold transition-colors">{isBrandFilter ? "Brands" : "Collections"}</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-gold">{collectionTitle}</li>
              </ol>
            </nav>

            {/* Back link */}
            <Link 
              to={isBrandFilter ? "/about" : isVibeCollection ? "/shop" : "/#collections"} 
              className="inline-flex items-center gap-2 font-sans text-sm text-forest/60 hover:text-gold transition-colors mb-8"
            >
              <ArrowLeft className="h-4 w-4" />
              {isBrandFilter ? "Back to About" : isVibeCollection ? "Back to Shop" : "Back to Collections"}
            </Link>
            
            <div className="max-w-3xl">
              <span className="font-sans text-xs font-medium uppercase tracking-[0.3em] text-gold mb-4 block">
                {isBrandFilter ? "Brand" : isVibeCollection ? "The Vibe" : "Collection"}
              </span>
              <h1 className="font-serif text-4xl lg:text-6xl xl:text-7xl font-normal mb-6 capitalize text-forest">
                {pageSeo.h1}
              </h1>
              <p className="font-sans text-lg lg:text-xl text-forest/70 max-w-2xl mb-4">
                {pageSeo.intro}
              </p>
              
              {/* Always takes a line, so the grid below doesn't jump when products load */}
              <p className="font-sans text-sm text-forest/50 mt-4 min-h-5">
                {!isLoading && displayProducts.length > 0 &&
                  `${displayProducts.length} product${displayProducts.length !== 1 ? "s" : ""}`}
              </p>
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <section className={`py-12 lg:py-20 relative ${isLoading ? "min-h-screen" : ""}`}>
          {/* Background texture */}
          <div 
            className="absolute inset-0 opacity-30 pointer-events-none"
            style={{ backgroundImage: `url(${textureCream})`, backgroundSize: 'cover' }}
          />
          
          <div className="container mx-auto px-4 lg:px-8 relative z-10">
            {/* Loading state */}
            {isLoading && (
              <div className="flex justify-center items-center py-20">
                <Loader2 className="h-8 w-8 animate-spin text-gold" />
                <span className="ml-3 text-muted-foreground">Loading products...</span>
              </div>
            )}

            {/* Error state */}
            {error && !isLoading && (
              <div className="text-center py-20">
                <p className="text-muted-foreground mb-4">
                  Unable to load products. Please try again.
                </p>
                <Button onClick={() => window.location.reload()}>
                  Refresh Page
                </Button>
              </div>
            )}

            {/* No products state */}
            {!isLoading && !error && displayProducts.length === 0 && (
              <div className="text-center py-20">
                <h3 className="font-serif text-2xl mb-4">No products found</h3>
                <p className="text-muted-foreground mb-6">
                  We're still curating this collection. Check back soon!
                </p>
                <Button asChild>
                  <Link to="/#shop">Browse All Products</Link>
                </Button>
              </div>
            )}

            {/* Products grid */}
            {!isLoading && displayProducts.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8 items-start">
                {displayProducts.map((product) => (
                  <ProductCard key={product.id} product={product} showProductOnly />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* People Also Ask / FAQ */}
        {faqItems.length > 0 && (
        <section className="py-12 lg:py-16 bg-cream border-t border-forest/10">
          <div className="container mx-auto px-4 lg:px-8 max-w-3xl">
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.3em] text-gold block mb-3">
              People Also Ask
            </span>
            <h2 className="font-serif text-3xl lg:text-4xl text-forest mb-8">
              Common questions
            </h2>
            <div className="space-y-6">
              {faqItems.map((item) => (
                <div key={item.q} className="border-b border-forest/10 pb-6">
                  <h3 className="font-serif text-lg lg:text-xl text-forest mb-2">{item.q}</h3>
                  <p className="font-sans text-sm lg:text-base text-forest/80 leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        )}

        {/* Related Collections */}
        <section className="py-12 lg:py-16 bg-sand/50">
          <div className="container mx-auto px-4 lg:px-8">
            <h2 className="font-serif text-2xl lg:text-3xl mb-8">Explore More Collections</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {collections
                .filter(c => c.id !== slug)
                .slice(0, 4)
                .map(collection => (
                  <Link
                    key={collection.id}
                    to={`/collections/${collection.id}`}
                    className="group relative aspect-[4/3] overflow-hidden rounded-lg"
                  >
                    <img
                      src={collection.image}
                      alt={collection.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/80 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <h3 className="font-serif text-lg text-cream font-bold">
                        {collection.name}
                      </h3>
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default CollectionPage;
