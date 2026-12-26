import StaticShell from "@/components/StaticShell";
import { useParams, Link, Navigate } from "react-router-dom";
import { RETIRED_BLOG_POSTS, isRetiredBlogPost } from "@/data/retiredBlogPosts";
import { blogUpdatedDate } from "@/data/blogUpdatedDates";
import { useQuery } from "@tanstack/react-query";
import { Helmet } from "@/lib/helmet-compat";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { supabase } from "@/integrations/supabase/client";
import { Calendar, ArrowLeft } from "lucide-react";
import { format } from "date-fns";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import BlogProductCard from "@/components/blog/BlogProductCard";
import AdaptogenChart from "@/components/blog/AdaptogenChart";
import NABeerCalorieChart from "@/components/blog/NABeerCalorieChart";
import { withBrand } from "@/lib/seo";
import { cleanTitle, cleanExcerpt, postBody } from "@/lib/blogText";

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string | null;
  featured_image: string | null;
  published_at: string | null;
  created_at: string;
  updated_at?: string | null;
}

// Strip markdown so FAQ answers read as clean plain text in structured data.
const stripMd = (s: string): string =>
  (s || "")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[*_`#>]/g, "")
    .replace(/\s+/g, " ")
    .trim();

// Parse a post's "Frequently asked questions" section (## heading, then ### Q
// + answer paragraphs) into FAQPage structured data. Returns null if the post
// has no FAQ section with at least 2 questions. Mirrored in
// scripts/generate-static-pages.mjs so the static SEO output matches the render.
const buildFaqSchema = (content: string | null | undefined) => {
  if (!content) return null;
  const faqs: { q: string; a: string }[] = [];
  let inFaq = false;
  let q: string | null = null;
  let ans: string[] = [];
  const flush = () => {
    if (q && ans.length) faqs.push({ q, a: stripMd(ans.join(" ")) });
    q = null;
    ans = [];
  };
  for (const raw of content.split(/\r?\n/)) {
    const line = raw.replace(/\s+$/, "");
    const h2 = /^##\s+(.+)$/.exec(line);
    const h3 = /^###\s+(.+)$/.exec(line);
    if (h2) {
      flush();
      inFaq = /frequently asked questions|^faqs?$/i.test(h2[1].trim());
      continue;
    }
    if (!inFaq) continue;
    if (h3) {
      flush();
      q = stripMd(h3[1]);
      continue;
    }
    // Also accept a standalone bold line as a question (e.g. **Question?**),
    // so FAQ sections work whether they use ### headings or bold questions.
    const boldQ = /^\*\*(.+?)\*\*$/.exec(line.trim());
    if (boldQ) {
      flush();
      q = stripMd(boldQ[1]);
      continue;
    }
    // The author link that closes older posts is a byline, not part of the answer.
    if (/^\[[^\]]+\]\(\/blog\?author=[^)]*\)$/.test(line.trim())) continue;
    if (line.trim()) ans.push(line.trim());
  }
  flush();
  if (faqs.length < 2) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
};

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();

  const { data: post, isLoading, error } = useQuery({
    queryKey: ["blog-post", slug],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("blog_posts")
        .select("*")
        .eq("slug", slug)
        .maybeSingle();

      if (error) throw error;
      return data as BlogPost | null;
    },
    enabled: !!slug,
  });

  // SEO meta values - optimized for search engines
  // Title: Keep under 60 chars for best display in SERPs
  const truncateTitle = (title: string, maxLen: number) => {
    if (title.length <= maxLen) return title;
    return title.substring(0, maxLen - 3).trim() + "...";
  };
  
  // Description: ideal 120-160 chars, brand-cleaned (dashes, doubled excerpts).
  const DEFAULT_DESC = "Discover alcohol-free drinks, mocktail recipes, and mindful drinking tips from Monday Morning Bottle Shop in San Diego.";
  const metaDescription = (excerpt: string | null | undefined): string => {
    let cleaned = cleanExcerpt(excerpt);
    if (!cleaned) return DEFAULT_DESC;
    if (cleaned.length > 155) cleaned = cleaned.substring(0, 155).replace(/\s+\S*$/, "") + "...";
    return cleaned;
  };

  const baseTitle = post ? cleanTitle(post.title) : "Blog Post";
  const pageTitle = withBrand(truncateTitle(baseTitle, 65));
  const pageDescription = metaDescription(post?.excerpt);
  const heroExcerpt = cleanExcerpt(post?.excerpt);
  const ogImage = post?.featured_image || "/og-monday-morning.png";
  const canonicalUrl = `https://mondaymorning-af.com/blog/${slug}`;
  const publishedDate = post?.published_at || post?.created_at;
  const updatedDate = blogUpdatedDate(slug);

  if (isRetiredBlogPost(slug)) {
    return <Navigate to={RETIRED_BLOG_POSTS[slug as string]} replace />;
  }

  if (isLoading) {
    return (
      <StaticShell
        fallback={
      <div className="min-h-screen bg-background brand-type">
        <Header />
        <main className="pt-24">
          <div className="container mx-auto px-4 py-16">
            <div className="max-w-3xl mx-auto">
              <div className="animate-pulse">
                <div className="h-8 bg-muted rounded w-1/4 mb-4" />
                <div className="h-12 bg-muted rounded w-3/4 mb-6" />
                <div className="aspect-[16/9] bg-muted rounded-lg mb-8" />
                <div className="space-y-4">
                  <div className="h-4 bg-muted rounded w-full" />
                  <div className="h-4 bg-muted rounded w-full" />
                  <div className="h-4 bg-muted rounded w-3/4" />
                </div>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
        }
      />
    );
  }

  if (error || !post) {
    return (
      <div className="min-h-screen bg-background brand-type">
        <Header />
        <main className="pt-24">
          <div className="container mx-auto px-4 py-16 text-center">
            <h1 className="font-serif text-4xl mb-4">Post Not Found</h1>
            <p className="text-muted-foreground mb-8">
              The blog post you're looking for doesn't exist.
            </p>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-gold hover:underline"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Blog
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const faqSchema = buildFaqSchema(post.content);

  return (
    <div className="min-h-screen bg-background brand-type">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <link rel="canonical" href={canonicalUrl} />
        
        {/* Open Graph */}
        <meta property="og:title" content={baseTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:site_name" content="Monday Morning Bottle Shop" />
        {publishedDate && (
          <meta property="article:published_time" content={publishedDate} />
        )}
        <meta property="article:section" content="Non-Alcoholic Drinks" />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={baseTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content={ogImage} />
        
        {/* JSON-LD Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "headline": baseTitle,
            "alternativeHeadline": baseTitle,
            "description": pageDescription,
            "image": ogImage,
            "datePublished": publishedDate,
            "dateModified": updatedDate || post.updated_at || publishedDate,
            "author": {
              "@type": "Organization",
              "name": "Monday Morning Bottle Shop",
              "url": "https://mondaymorning-af.com"
            },
            "publisher": {
              "@type": "Organization",
              "name": "Monday Morning Bottle Shop",
              "url": "https://mondaymorning-af.com",
              "logo": {
                "@type": "ImageObject",
                "url": "https://mondaymorning-af.com/logo.png"
              }
            },
            "mainEntityOfPage": {
              "@type": "WebPage",
              "@id": canonicalUrl
            },
            "keywords": "non-alcoholic drinks, NA beverages, mocktails, alcohol-free, San Diego, mindful drinking, sober-curious"
          })}
        </script>

        {/* FAQPage structured data, parsed from the post's FAQ section (targets People Also Ask) */}
        {faqSchema && (
          <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        )}
      </Helmet>

      <Header />
      <main>
        <article>
          {/* Hero Image */}
          <div className="relative h-[65vh] min-h-[520px] overflow-hidden">
            <img
              src={post.featured_image || "/images/blog/na-red-wines-guide.jpg"}
              alt={baseTitle}
              className="w-full h-full object-cover"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/60 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12">
              <div className="container mx-auto max-w-3xl">
                <Link
                  to="/blog"
                  className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-4 transition-colors text-sm font-sans"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to Blog
                </Link>
                <h1 className="font-serif text-3xl md:text-5xl lg:text-6xl text-white leading-tight mb-3">
                  {baseTitle}
                </h1>
                {heroExcerpt && (
                  <p className="text-white/80 text-lg md:text-xl font-sans leading-relaxed mb-4 max-w-2xl">
                    {heroExcerpt}
                  </p>
                )}
                <div className="flex items-center gap-3 text-white/70 text-sm">
                  <Calendar className="w-4 h-4" />
                  <time>
                    {updatedDate && "Updated "}
                    {format(
                      new Date(updatedDate || post.published_at || post.created_at),
                      "MMMM d, yyyy"
                    )}
                  </time>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="bg-cream">
            <div className="container mx-auto px-4 py-12 md:py-20">
              <div className="max-w-3xl mx-auto">
                {(() => {
                  const cleanContent = postBody(post.content);
                  // Split on both PRODUCT and special chart placeholders
                  const parts = cleanContent.split(/(\{\{PRODUCT:[^}]+\}\}|\{\{ADAPTO_CHART\}\}|\{\{CALORIE_CHART\}\})/);
                  return parts.map((part, i) => {
                    const productMatch = part.match(/^\{\{PRODUCT:([^}]+)\}\}$/);
                    if (productMatch) {
                      return <BlogProductCard key={`product-${i}`} handle={productMatch[1].trim()} />;
                    }
                    if (part === '{{ADAPTO_CHART}}') {
                      return <AdaptogenChart key={`chart-${i}`} />;
                    }
                    if (part === '{{CALORIE_CHART}}') {
                      return <NABeerCalorieChart key={`calorie-chart-${i}`} />;
                    }
                    return (
                      <div
                        key={`content-${i}`}
                        className="prose prose-lg dark:prose-invert max-w-none
                          prose-headings:font-serif prose-headings:text-forest
                          prose-h2:text-3xl prose-h2:md:text-4xl prose-h2:mt-16 prose-h2:mb-6 prose-h2:border-b prose-h2:border-forest/20 prose-h2:pb-4
                          prose-h3:text-xl prose-h3:md:text-2xl prose-h3:text-forest/80 prose-h3:italic prose-h3:mt-2 prose-h3:mb-4
                          prose-p:text-foreground/85 prose-p:leading-relaxed prose-p:text-[17px]
                          prose-strong:text-foreground prose-strong:font-semibold
                          prose-a:text-forest prose-a:underline prose-a:underline-offset-2 hover:prose-a:text-gold
                          prose-blockquote:border-l-4 prose-blockquote:border-gold prose-blockquote:bg-gold/5 prose-blockquote:px-6 prose-blockquote:py-4 prose-blockquote:rounded-r-lg prose-blockquote:not-italic
                          prose-img:rounded-xl prose-img:shadow-lg prose-img:my-10
                          prose-table:border prose-table:border-border prose-th:bg-forest prose-th:text-white prose-th:font-sans prose-th:text-sm prose-th:px-3 prose-th:py-2
                          prose-td:px-3 prose-td:py-2 prose-td:text-sm prose-td:border-b prose-td:border-border
                          prose-hr:border-forest/20 prose-hr:my-12"
                      >
                        <ReactMarkdown
                          remarkPlugins={[remarkGfm]}
                          disallowedElements={['script', 'iframe', 'object', 'embed']}
                          unwrapDisallowed={true}
                          urlTransform={(url) => {
                            if (url.startsWith('javascript:') || url.startsWith('data:')) {
                              return '#blocked';
                            }
                            return url;
                          }}
                          components={{
                            a: ({ href, children, ...props }) => {
                              if (href?.startsWith('/product/')) {
                                return (
                                  <Link
                                    to={href}
                                    className="text-forest hover:text-gold underline underline-offset-2 font-semibold"
                                    {...props}
                                  >
                                    {children}
                                  </Link>
                                );
                              }
                              return <a href={href} {...props}>{children}</a>;
                            },
                          }}
                        >
                          {part}
                        </ReactMarkdown>
                      </div>
                    );
                  });
                })()}
              </div>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default BlogPost;
