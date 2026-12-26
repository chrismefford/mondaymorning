import { useState, useEffect } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle, Info, Wine, Beer, Martini, Leaf, Sparkles, GlassWater, Cherry, Coffee, Droplets, Heart, ShoppingCart, ExternalLink } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { generateFAQSchema, generateBreadcrumbSchema, websiteSchema, SITE_URL } from "@/lib/seo";
import { useShopifyProduct } from "@/hooks/useShopifyProduct";
import { useCart } from "@/hooks/useCart";

// Lifestyle images
import naTropicalMocktails from "@/assets/lifestyle/na-tropical-mocktails.jpg";
import naSpiritCocktail from "@/assets/lifestyle/na-spirit-cocktail.jpg";
import spiritBarCraft from "@/assets/lifestyle/spirit-bar-craft.jpg";
import beachSunsetCocktails from "@/assets/lifestyle/beach-sunset-cocktails.jpg";
import gardenPartyToast from "@/assets/lifestyle/garden-party-toast.jpg";
import upscaleBarToast from "@/assets/lifestyle/upscale-bar-toast.jpg";

// Recipe images
import virginMojito from "@/assets/recipes/virgin-mojito.jpg";
import virginMargarita from "@/assets/recipes/virgin-margarita.jpg";
import roseSpritzerImg from "@/assets/recipes/rose-spritzer.jpg";
import cucumberCooler from "@/assets/recipes/cucumber-cooler.jpg";
import espressoMocktail from "@/assets/recipes/espresso-mocktail.jpg";
import peachBellini from "@/assets/recipes/peach-bellini.jpg";
import lavenderLemonade from "@/assets/recipes/lavender-lemonade.jpg";
import darkStormy from "@/assets/recipes/dark-stormy.jpg";
import passionFruit from "@/assets/recipes/passion-fruit.jpg";
import aperitifSpritz from "@/assets/recipes/aperitif-spritz.jpg";

// --- Recipe Product Card ---
const RecipeProductCard = ({ handle }: { handle: string }) => {
  const { data: product, isLoading } = useShopifyProduct(handle);
  const { addToCart } = useCart();

  if (isLoading) {
    return (
      <div className="mt-5 animate-pulse rounded-xl border border-border bg-card p-4">
        <div className="flex gap-4 items-center">
          <div className="w-16 h-16 rounded-lg bg-muted shrink-0" />
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-muted rounded w-2/3" />
            <div className="h-4 bg-muted rounded w-1/4" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) return null;

  const imageUrl = product.raw?.featuredImage?.url || product.image;
  const price = product.raw?.priceRange?.minVariantPrice?.amount
    ? `$${parseFloat(product.raw.priceRange.minVariantPrice.amount).toFixed(2)}`
    : product.price;
  const variantId = product.raw?.variants?.edges?.[0]?.node?.id;
  const available = product.raw?.variants?.edges?.some((e: any) => e.node.availableForSale) !== false;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (variantId && available) {
      addToCart(variantId, 1);
    }
  };

  return (
    <Link
      to={`/product/${handle}`}
      className="mt-5 flex gap-4 items-center rounded-xl border border-border bg-card p-4 hover:shadow-md hover:border-primary/30 transition-all group no-underline"
    >
      {imageUrl && (
        <div className="w-16 h-16 rounded-lg overflow-hidden bg-muted shrink-0">
          <img src={imageUrl} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" loading="lazy" />
        </div>
      )}
      <div className="flex-1 min-w-0">
        <p className="text-xs uppercase tracking-widest text-muted-foreground mb-0.5">Featured Product</p>
        <p className="font-serif text-base text-foreground leading-tight truncate">{product.name}</p>
        <p className="text-sm font-semibold text-foreground/70">{price}</p>
      </div>
      <div className="flex gap-2 shrink-0">
        <Button
          size="sm"
          onClick={handleAddToCart}
          disabled={!available}
          className="bg-ocean hover:bg-ocean/90 text-white"
        >
          <ShoppingCart className="w-3.5 h-3.5 mr-1.5" />
          {available ? "Add" : "Sold Out"}
        </Button>
      </div>
    </Link>
  );
};

// --- Recipe data with real product handles ---
const recipes = [
  {
    id: 1,
    title: "Classic Non Alc Mojito",
    description: "Fresh mint, lime, and sparkling soda paired with Abstinence Cape Spice for a warm, botanical take on the Cuban classic. The allspice and cassia notes add depth that traditional rum brings through aging.",
    image: virginMojito,
    prepTime: "5 min",
    servings: 1,
    difficulty: "Easy",
    ingredients: ["2 oz Abstinence Cape Spice", "6 fresh mint leaves", "1 oz fresh lime juice", "0.75 oz simple syrup", "Sparkling water", "Lime wheel and mint sprig"],
    productHandle: "abstinence-spirits-cape-spice",
  },
  {
    id: 2,
    title: "Spicy Non Alc Margarita",
    description: "Almave Blanco brings authentic blue agave flavor to this jalape\u00f1o-spiked margarita. Made from real agave in Jalisco, Mexico, it delivers the tequila-forward bite without the alcohol.",
    image: virginMargarita,
    prepTime: "5 min",
    servings: 1,
    difficulty: "Easy",
    ingredients: ["2 oz Almave Blanco", "1 oz fresh lime juice", "0.75 oz agave syrup", "2 jalape\u00f1o slices", "Tajin rim", "Lime wheel"],
    productHandle: "almave-blanco",
  },
  {
    id: 3,
    title: "Non Alc Ros\u00e9 Spritz",
    description: "A breezy, effervescent spritz using Abstinence Blood Orange Aperitivo Spritz as the base. The citrus-forward bitterness and sparkling finish make this feel like summer on the Amalfi coast.",
    image: roseSpritzerImg,
    prepTime: "3 min",
    servings: 1,
    difficulty: "Easy",
    ingredients: ["4 oz Abstinence Blood Orange Aperitivo Spritz", "1 oz elderflower tonic", "Sparkling water", "Fresh strawberry", "Rosemary sprig"],
    productHandle: "abstinence-spirits-blood-orange-aperitivo-spritz",
  },
  {
    id: 4,
    title: "Cucumber Gin Cooler",
    description: "Abstinence Cape Floral brings rose geranium, juniper, and coriander to this impossibly refreshing cooler. Muddled cucumber and elderflower syrup round it into the perfect warm-weather sipper.",
    image: cucumberCooler,
    prepTime: "5 min",
    servings: 1,
    difficulty: "Easy",
    ingredients: ["2 oz Abstinence Cape Floral", "3 cucumber slices", "0.5 oz elderflower syrup", "0.75 oz fresh lime juice", "Tonic water", "Cucumber ribbon"],
    productHandle: "abstinence-spirits-cape-floral",
  },
  {
    id: 5,
    title: "Non Alc Espresso Martini",
    description: "Abstinence Epilogue X provides the smoky, oak-aged malt backbone for this espresso martini riff. Shaken with fresh espresso and vanilla syrup, it is the most photogenic zero-proof cocktail you will make.",
    image: espressoMocktail,
    prepTime: "5 min",
    servings: 1,
    difficulty: "Medium",
    ingredients: ["2 oz Abstinence Epilogue X", "1 oz fresh espresso (chilled)", "0.5 oz vanilla simple syrup", "Dash of All The Bitter New Orleans Bitters", "3 espresso beans"],
    productHandle: "abstinence-spirits-epilogue-x",
  },
  {
    id: 6,
    title: "Peach Bellini Fizz",
    description: "Sweet white peach puree meets Abstinence Lemon Aperitivo Spritz for a brunch-worthy Bellini with a citrus twist. Bright, bubbly, and celebratory without a drop of alcohol.",
    image: peachBellini,
    prepTime: "3 min",
    servings: 1,
    difficulty: "Easy",
    ingredients: ["4 oz Abstinence Lemon Aperitivo Spritz", "2 oz white peach puree", "Dash of All The Bitter Aromatic Bitters", "Fresh peach slice"],
    productHandle: "abstinence-spirits-lemon-aperitivo-spritz",
  },
  {
    id: 7,
    title: "Lavender Citrus Lemonade",
    description: "Portland Syrups Lavender combined with Abstinence Cape Citrus creates a floral, sun-drenched lemonade. The grapefruit and buchu notes in the spirit lift the lavender into something truly special.",
    image: lavenderLemonade,
    prepTime: "5 min",
    servings: 1,
    difficulty: "Easy",
    ingredients: ["2 oz Abstinence Cape Citrus", "0.75 oz Portland Syrups Lavender", "1.5 oz fresh lemon juice", "Sparkling water", "Dried lavender sprig", "Lemon wheel"],
    productHandle: "abstinence-spirits-cape-citrus",
  },
  {
    id: 8,
    title: "Dark and Stormy (Zero-Proof)",
    description: "Abstinence Epilogue X stands in for dark rum with its smoked, peated malt character. Paired with Portland Syrups Ginger and fresh lime, it delivers a bold, warming cocktail with serious depth.",
    image: darkStormy,
    prepTime: "3 min",
    servings: 1,
    difficulty: "Easy",
    ingredients: ["2 oz Abstinence Epilogue X", "0.75 oz Portland Syrups Ginger", "4 oz sparkling water", "0.5 oz fresh lime juice", "Lime wedge", "Candied ginger"],
    productHandle: "portland-syrups-ginger",
  },
  {
    id: 9,
    title: "Agave Old Fashioned",
    description: "Almave \u00c1mbar, made from aged blue agave in Jalisco, brings the sweetness and body needed for a proper spirit-forward sipper. A few dashes of Cherry Coffee Blast bitters tie it all together.",
    image: passionFruit,
    prepTime: "3 min",
    servings: 1,
    difficulty: "Easy",
    ingredients: ["2.5 oz Almave \u00c1mbar", "0.25 oz Portland Syrups Brown Sugar", "3 dashes All The Bitter Cherry Coffee Blast Bitters", "Orange peel", "Luxardo cherry"],
    productHandle: "almave-ambar",
  },
  {
    id: 10,
    title: "Blood Orange Aperol Spritz",
    description: "The iconic Italian aperitivo, reimagined with Abstinence Blood Orange Aperitif. The African wormwood bitterness and blood orange citrus deliver golden-hour magic without the alcohol.",
    image: aperitifSpritz,
    prepTime: "3 min",
    servings: 1,
    difficulty: "Easy",
    ingredients: ["2 oz Abstinence Blood Orange Aperitif", "3 oz Abstinence Lemon Aperitivo Spritz", "Splash of soda water", "Orange slice", "Green olive"],
    productHandle: "abstinence-spirits-blood-orange-aperitif",
  },
];

// Category data
const categories = [
  {
    icon: Beer,
    title: "Non Alc Beer",
    description: "Craft lagers, IPAs, stouts, and wheat beers brewed to 0.0% or under 0.5% ABV. Brands like Go Brewing and Below Brew Co. have redefined what NA beer can taste like.",
    link: "/collections/na-beer",
  },
  {
    icon: Wine,
    title: "Non Alc Wine",
    description: "Full-bodied reds, crisp whites, and sparkling ros\u00e9s made from real wine grapes with the alcohol gently removed. Perfect for dinner pairings and celebrations.",
    link: "/collections/wine-alternatives",
  },
  {
    icon: Martini,
    title: "Zero-Proof Spirits",
    description: "Non alc gin, tequila, vodka, whiskey, and rum alternatives designed for cocktail making. These are the backbone of the non alc cocktail movement.",
    link: "/collections/spirit-alternatives",
  },
  {
    icon: Leaf,
    title: "Functional and Adaptogenic Drinks",
    description: "Beyond mimicking alcohol, functional beverages use adaptogens, nootropics, and botanicals to deliver a mood lift, calm, or focus without any alcohol.",
    link: "/collections/functional",
  },
  {
    icon: GlassWater,
    title: "Non-Alcoholic Seltzers",
    description: "Crisp, flavored sparkling waters and non-alcoholic hard seltzers that deliver refreshment without the buzz. Think White Claw vibes, 0.0% ABV reality.",
    link: "/shop",
  },
  {
    icon: Cherry,
    title: "Non Alc Cider and RTDs",
    description: "Ready-to-drink canned cocktails, non alc ciders, and grab-and-go options for when you want convenience without compromise.",
    link: "/shop",
  },
];

// FAQs
const faqs = [
  {
    question: "What does non alc mean?",
    answer: "Non alc is shorthand for non-alcoholic. It refers to any beverage that contains little to no alcohol, typically under 0.5% ABV. Many non alc drinks are brewed, fermented, or distilled using traditional methods and then have the alcohol removed, while others are crafted from scratch without any alcohol production."
  },
  {
    question: "Is non alc the same as zero-proof?",
    answer: "They overlap but are not identical. Zero-proof specifically means 0.0% ABV, containing absolutely no alcohol. Non alc (non-alcoholic) can legally contain up to 0.5% ABV in the US, which is a trace amount comparable to what you find in ripe bananas or kombucha. If complete alcohol absence matters to you, look for the 0.0% label."
  },
  {
    question: "Are non-alcoholic seltzers actually alcohol-free?",
    answer: "Most non-alcoholic seltzers on the market are 0.0% ABV, making them completely alcohol-free. However, some products labeled as 'non-alcoholic hard seltzer' may contain up to 0.5% ABV. Always check the label to confirm."
  },
  {
    question: "Where can I buy non alc drinks near me?",
    answer: "Monday Morning Bottle Shop has two locations in San Diego: Pacific Beach (1854 Garnet Ave) and Ocean Beach (4967 Newport Ave). We carry over 450 non alc options across beer, wine, spirits, seltzers, and functional drinks. You can also shop our full catalog online with nationwide shipping."
  },
  {
    question: "Do non alc drinks taste like the real thing?",
    answer: "The best ones do, and the category has improved dramatically since 2020. Non alc beers from Go Brewing and Beaglepuss hold their own next to any craft beer. Non alc spirits like Abstinence and Almave are designed specifically for cocktail making and deliver real complexity. The key is finding the right brands, which is exactly what our tasting room is for."
  },
  {
    question: "Are non alc drinks healthier than alcoholic drinks?",
    answer: "In most cases, yes. Non alc drinks eliminate ethanol, which is classified as a Group 1 carcinogen. They typically contain fewer calories, no hangover risk, and do not disrupt sleep patterns. Functional non alc beverages can even include beneficial ingredients like adaptogens, vitamins, and nootropics."
  },
  {
    question: "Can you get a buzz from non alc drinks?",
    answer: "Traditional non alc drinks (beer, wine, spirits alternatives) will not give you a buzz. However, functional beverages containing adaptogens, kava, or nootropics can create a mild mood shift: relaxation, social ease, or heightened focus. These effects are not the same as alcohol intoxication and carry no hangover."
  },
  {
    question: "What are the best non alc cocktail recipes for beginners?",
    answer: "Start with recipes that use familiar flavors: a Non Alc Mojito with Abstinence Cape Spice, a Zero-Proof Margarita with Almave Blanco, or a Blood Orange Spritz with Abstinence Aperitif. These use simple techniques and products available in our shop. The 10 recipes on this page are all beginner-friendly."
  },
  {
    question: "What is a non-alcoholic hard seltzer?",
    answer: "A non-alcoholic hard seltzer is a sparkling flavored water that mimics the taste and experience of hard seltzers like White Claw or Truly, but with 0.0% or near-zero alcohol content. Brands like Hoptea and various craft producers make excellent versions."
  },
  {
    question: "Is Pathfinder non alc?",
    answer: "Yes, Pathfinder is a non-alcoholic spirit made with hemp and botanical ingredients. It contains 0.0% ABV and is designed to be used as a base for non alc cocktails. It has an earthy, herbaceous flavor profile that works well in stirred drinks and spritzes."
  },
];

const faqSchema = generateFAQSchema(faqs);

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "10 Exciting Non Alc Drink Recipes to Delight Your Taste Buds",
  "description": "Discover 10 delicious non alc drink recipes that will tantalize your taste buds and elevate your gatherings without alcohol.",
  "author": {
    "@type": "Organization",
    "name": "Monday Morning Bottle Shop",
  },
  "publisher": {
    "@type": "Organization",
    "name": "Monday Morning Bottle Shop",
    "logo": { "@type": "ImageObject", "url": `${SITE_URL}/logo.png` },
  },
  "datePublished": "2025-06-01",
  "dateModified": "2026-02-23",
  "mainEntityOfPage": `${SITE_URL}/non-alc-drinks`,
  "image": `${SITE_URL}/og-monday-morning.png`,
};

const breadcrumbSchema = generateBreadcrumbSchema([
  { name: "Home", url: SITE_URL },
  { name: "Non Alc Drinks", url: `${SITE_URL}/non-alc-drinks` },
]);

const tocSections = [
  { id: "what-is-non-alc", label: "What Is Non Alc?" },
  { id: "recipes", label: "10 Recipes" },
  { id: "categories", label: "Types of Non Alc" },
  { id: "seltzers", label: "Non Alc Seltzers" },
  { id: "how-theyre-made", label: "How They're Made" },
  { id: "who-drinks-non-alc", label: "Who It's For" },
  { id: "buying-guide", label: "Buying Guide" },
  { id: "faqs", label: "FAQs" },
];

const NonAlcDrinks = () => {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );

    tocSections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <SEO
        title="10 Best Non-Alcoholic Drink Recipes: Easy NA Cocktails | Monday Morning"
        description="10 non-alcoholic drink recipes that actually taste great. Easy zero-proof cocktails for parties, dinners and weeknights, built with bottles we stock in San Diego."
        path="/non-alc-drinks"
        type="article"
        schema={[articleSchema, faqSchema, breadcrumbSchema, websiteSchema]}
      />

      {/* Hero */}
      <div className="relative min-h-[65vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={naTropicalMocktails}
            alt="Colorful non alc cocktails arranged on a bar"
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
        </div>

        <Header />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center pt-24">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center justify-center gap-2 text-sm text-white/60">
              <li><Link to="/" className="hover:text-white/80 transition-colors">Home</Link></li>
              <li>/</li>
              <li className="text-white/90">Non Alc Drinks</li>
            </ol>
          </nav>

          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white mb-6 leading-tight">
            10 Exciting Non Alc Drink Recipes to Delight Your Taste Buds
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-8">
            Everything you need to know about non alc drinks, from craft cocktail recipes to the best non-alcoholic seltzers, spirits, and wines on the market.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-ocean hover:bg-ocean/90 text-white rounded-full px-8">
              <Link to="/shop">Shop Non Alc Drinks <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10 rounded-full px-8">
              <Link to="/recipes">Browse All Recipes</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Sticky TOC */}
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4">
          <nav className="flex gap-1 overflow-x-auto py-3 scrollbar-hide">
            {tocSections.map(({ id, label }) => (
              <button
                key={id}
                onClick={() => scrollToSection(id)}
                className={`px-4 py-2 text-sm font-medium rounded-full whitespace-nowrap transition-colors ${
                  activeSection === id
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                {label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      <main className="bg-background">
        {/* What is Non Alc */}
        <section id="what-is-non-alc" className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-6">
                  What Does "Non Alc" Actually Mean?
                </h2>
                <p className="text-muted-foreground mb-4">
                  Non alc is the shorthand that has become the default way people search for, talk about, and order non-alcoholic beverages. It covers the entire spectrum: non alc beer, non alc wine, non alc spirits, non-alcoholic seltzers, functional drinks, and everything in between.
                </p>
                <p className="text-muted-foreground mb-4">
                  In the United States, a beverage labeled "non-alcoholic" can contain up to 0.5% ABV, which is a trace amount found naturally in foods like ripe bananas, fermented bread, and kombucha. Products labeled "alcohol-free" or "0.0% ABV" contain no measurable alcohol whatsoever.
                </p>
                <p className="text-muted-foreground mb-6">
                  The non alc category is not just about removing alcohol. The best non alc drinks are engineered from the ground up to deliver complexity, flavor, and even functional benefits. From hop-forward NA IPAs to distilled botanical spirits and adaptogen-infused seltzers, this is a category defined by innovation, not limitation.
                </p>

                <div className="bg-muted/50 rounded-xl p-6 border border-border">
                  <div className="flex items-start gap-3">
                    <Info className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                    <div>
                      <p className="font-medium text-foreground mb-1">Quick Distinction</p>
                      <p className="text-sm text-muted-foreground">
                        "Non-alcoholic" = up to 0.5% ABV. "Alcohol-free" or "0.0%" = zero alcohol. "Zero-proof" = 0.0% ABV. All fall under the "non alc" umbrella.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative rounded-2xl overflow-hidden aspect-[4/5]">
                <img src={spiritBarCraft} alt="Bartender crafting a non alc cocktail with premium spirits alternatives" className="w-full h-full object-cover" loading="lazy" />
              </div>
            </div>
          </div>
        </section>

        {/* 10 Recipes */}
        <section id="recipes" className="py-16 md:py-24 bg-muted/30">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
                10 Non Alc Drink Recipes You Need to Try
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Every recipe below features products we carry at Monday Morning Bottle Shop. Add them directly to your cart and start mixing.
              </p>
            </div>

            <div className="space-y-16">
              {recipes.map((recipe, index) => (
                <div
                  key={recipe.id}
                  className={`grid md:grid-cols-2 gap-8 lg:gap-12 items-start ${
                    index % 2 === 1 ? "md:[direction:rtl] md:*:[direction:ltr]" : ""
                  }`}
                >
                  <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
                    <img src={recipe.image} alt={recipe.title} className="w-full h-full object-cover" loading="lazy" />
                    <div className="absolute top-4 left-4 bg-black/70 text-white text-sm font-medium px-3 py-1 rounded-full">
                      #{index + 1}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-serif text-2xl md:text-3xl text-foreground mb-3">
                      {recipe.title}
                    </h3>
                    <p className="text-muted-foreground mb-4">{recipe.description}</p>

                    <div className="flex gap-4 text-sm text-muted-foreground mb-4">
                      <span>{recipe.prepTime}</span>
                      <span>Serves {recipe.servings}</span>
                      <span>{recipe.difficulty}</span>
                    </div>

                    <div className="bg-muted/50 rounded-xl p-5 border border-border">
                      <p className="font-medium text-foreground text-sm mb-3">Ingredients</p>
                      <ul className="space-y-1.5">
                        {recipe.ingredients.map((ingredient, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <CheckCircle className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                            {ingredient}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Product Card with Add to Cart */}
                    <RecipeProductCard handle={recipe.productHandle} />
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-16">
              <Button asChild size="lg" className="bg-ocean hover:bg-ocean/90 text-white rounded-full px-8">
                <Link to="/shop">Shop All Products <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Types of Non Alc */}
        <section id="categories" className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">Types of Non Alc Drinks</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                The non alc world is massive and growing fast. Here is a breakdown of every major category, what to expect, and where to find the best options.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {categories.map((cat) => (
                <Link key={cat.title} to={cat.link} className="group bg-card border border-border rounded-2xl p-6 hover:shadow-lg transition-all hover:border-primary/30">
                  <cat.icon className="h-8 w-8 text-primary mb-4" />
                  <h3 className="font-serif text-xl text-foreground mb-2 group-hover:text-primary transition-colors">{cat.title}</h3>
                  <p className="text-sm text-muted-foreground">{cat.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Non Alc Seltzers Deep Dive */}
        <section id="seltzers" className="py-16 md:py-24 bg-muted/30">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="relative rounded-2xl overflow-hidden aspect-[4/5]">
                <img src={beachSunsetCocktails} alt="Friends enjoying non-alcoholic seltzers at sunset on the beach" className="w-full h-full object-cover" loading="lazy" />
              </div>
              <div>
                <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-6">Non-Alcoholic Seltzers: The Full Guide</h2>
                <p className="text-muted-foreground mb-4">
                  Non-alcoholic hard seltzers are one of the fastest-growing segments in the entire non alc category. They deliver the same crisp, flavored, sparkling experience as brands like White Claw and Truly, but with 0.0% alcohol content.
                </p>
                <p className="text-muted-foreground mb-4">
                  Unlike traditional sparkling water, NA seltzers are specifically designed to replicate the drinking experience of hard seltzers. Many use hop extracts, botanicals, or natural flavoring to create that slightly more complex flavor profile that separates a seltzer from a La Croix.
                </p>
                <p className="text-muted-foreground mb-6">
                  Popular NA seltzer brands include Hoptea, Lagunitas Hoppy Refresher, and Boulevard's Quirk Non-Alcohol line. These are perfect for outdoor events, beach days, BBQs, and any situation where you want something light and crushable without the alcohol.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "Calories", value: "0-50 per can" },
                    { label: "ABV", value: "0.0%" },
                    { label: "Sugar", value: "0-5g typically" },
                    { label: "Best for", value: "Outdoor, social" },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-background rounded-xl p-4 border border-border text-center">
                      <p className="text-sm text-muted-foreground text-balance">{stat.label}</p>
                      <p className="font-semibold text-foreground">{stat.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How They're Made */}
        <section id="how-theyre-made" className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-6">How Non Alc Drinks Are Made</h2>
                <p className="text-muted-foreground mb-4">
                  There is no single method for making non alc beverages. The process depends entirely on the type of drink being produced, and each method has trade-offs in flavor, cost, and complexity.
                </p>
                <div className="space-y-6 mt-8">
                  {[
                    { title: "Dealcoholization (Beer and Wine)", text: "The beverage is brewed or fermented normally, then the alcohol is removed through vacuum distillation, reverse osmosis, or spinning cone technology. This preserves the original flavor profile while reducing ABV to under 0.5%." },
                    { title: "Distillation Without Alcohol (Spirits)", text: "Non alc spirits are typically made by distilling or macerating botanicals, spices, and other flavor compounds without ever producing ethanol. The result is a complex, aromatic liquid designed for cocktail mixing." },
                    { title: "Functional Formulation (Adaptogens and Nootropics)", text: "Functional non alc drinks are formulated from scratch using ingredients like ashwagandha, reishi mushroom, L-theanine, and kava. These are blended with natural flavors and sparkling water to create mood-enhancing beverages." },
                    { title: "Arrested Fermentation (Seltzers and Ciders)", text: "Some non alc seltzers and ciders use arrested fermentation, where the fermentation process is stopped before significant alcohol is produced. This creates natural carbonation and subtle flavor complexity." },
                  ].map((method) => (
                    <div key={method.title} className="border-l-2 border-primary/40 pl-5">
                      <h3 className="font-medium text-foreground mb-1">{method.title}</h3>
                      <p className="text-sm text-muted-foreground">{method.text}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative rounded-2xl overflow-hidden aspect-[4/5]">
                <img src={naSpiritCocktail} alt="Non alc spirit being poured into a cocktail glass" className="w-full h-full object-cover" loading="lazy" />
              </div>
            </div>
          </div>
        </section>

        {/* Who Drinks Non Alc */}
        <section id="who-drinks-non-alc" className="py-16 md:py-24 bg-muted/30">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">Who Drinks Non Alc?</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                The non alc customer is not a single demographic. It is a cross-section of people who want great drinks without the downsides of alcohol.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Heart, title: "Health-Conscious Drinkers", text: "People cutting alcohol for better sleep, fitness, mental clarity, or long-term health. The fastest growing segment." },
                { icon: Sparkles, title: "Sober-Curious", text: "Not necessarily sober, just questioning their relationship with alcohol and exploring what life looks like with less of it." },
                { icon: Droplets, title: "Designated Drivers and Parents", text: "People who still want a sophisticated drink at social events but need to stay sharp. Non alc gives them a real option beyond soda." },
                { icon: Coffee, title: "Professionals and Athletes", text: "Peak performers who treat their bodies like a competitive advantage. Eliminating alcohol is the easiest performance upgrade available." },
              ].map((persona) => (
                <div key={persona.title} className="bg-card border border-border rounded-2xl p-6">
                  <persona.icon className="h-7 w-7 text-primary mb-4" />
                  <h3 className="font-medium text-foreground mb-2">{persona.title}</h3>
                  <p className="text-sm text-muted-foreground">{persona.text}</p>
                </div>
              ))}
            </div>
            <div className="mt-12 relative rounded-2xl overflow-hidden">
              <img src={gardenPartyToast} alt="Friends toasting with non alc drinks at a garden party" className="w-full h-64 md:h-80 object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-8">
                <p className="text-white text-lg md:text-xl font-serif max-w-2xl">
                  Only 54% of US adults say they drink, the lowest Gallup has ever recorded. Non alc is not a niche. It is the new normal.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Buying Guide */}
        <section id="buying-guide" className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="relative rounded-2xl overflow-hidden aspect-[4/5]">
                <img src={upscaleBarToast} alt="Curated non alc drink selection at Monday Morning Bottle Shop" className="w-full h-full object-cover" loading="lazy" />
              </div>
              <div>
                <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-6">Where to Buy Non Alc Drinks</h2>
                <p className="text-muted-foreground mb-4">
                  Finding quality non alc drinks used to mean scouring grocery store aisles for a single dusty O'Doul's. That era is over. Dedicated non alc bottle shops, online retailers, and specialty bars have made it easier than ever to explore the category.
                </p>
                <p className="text-muted-foreground mb-4">
                  If you are in San Diego, Monday Morning Bottle Shop is your home base. We carry over 450 non alc options across every category, and our tasting rooms in Pacific Beach and Ocean Beach let you try before you buy. No guessing, no wasted money on products you might not like.
                </p>
                <p className="text-muted-foreground mb-6">
                  For those outside San Diego, we ship nationwide through our online shop. We also stock non alc wine, non alc champagne, non alc beer, non alc spirits, functional drinks, and non-alcoholic seltzers from the best brands in the world.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button asChild size="lg" className="bg-ocean hover:bg-ocean/90 text-white rounded-full px-8">
                    <Link to="/shop">Shop Online <ArrowRight className="ml-2 h-4 w-4" /></Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="rounded-full px-8">
                    <Link to="/locations">Visit Our Tasting Rooms</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Market Growth Stats */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">Non Alc by the Numbers</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { value: "54%", label: "US Adults Who Drink, a Record Low (Gallup, 2025)" },
                { value: "2", label: "San Diego Tasting Rooms" },
                { value: "450+", label: "Products We Carry" },
                { value: "53%", label: "Say Moderate Drinking Is Unhealthy (Gallup, 2025)" },
              ].map((stat) => (
                <div key={stat.label} className="text-center bg-card border border-border rounded-2xl p-6">
                  <p className="text-3xl md:text-4xl font-bold text-primary mb-2">{stat.value}</p>
                  <p className="text-sm text-muted-foreground text-balance">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section id="faqs" className="py-16 md:py-24">
          <div className="max-w-3xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
                Frequently Asked Questions About Non Alc Drinks
              </h2>
            </div>
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`faq-${index}`} className="bg-card border border-border rounded-xl px-6">
                  <AccordionTrigger className="text-left font-medium text-foreground hover:no-underline">{faq.question}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">Ready to Explore Non Alc?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              Whether you are mixing your first non alc cocktail at home or building out a full zero-proof bar, we have the products, the recipes, and the expertise to help you make the switch.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-ocean hover:bg-ocean/90 text-white rounded-full px-8">
                <Link to="/shop">Shop Non Alc Drinks <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full px-8">
                <Link to="/locations">Visit Our San Diego Tasting Room</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default NonAlcDrinks;
