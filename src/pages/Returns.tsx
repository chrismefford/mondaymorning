import Header from "@/components/layout/Header";
import SEO from "@/components/SEO";
import Footer from "@/components/layout/Footer";
import textureCream from "@/assets/texture-cream.webp";

const Returns = () => {
  return (
    <div className="min-h-screen bg-cream brand-type">
      <SEO title="Returns and Refunds" description="All sales are final at Monday Morning, because we sell food and drinks. If an order arrives damaged, or we sent the wrong item, email us within 48 hours." path="/returns" />
      <Header />
      
      <main>
        <section className="relative pt-24 lg:pt-32 pb-16 lg:pb-24 overflow-hidden">
          <div 
            className="absolute inset-0 opacity-30 pointer-events-none"
            style={{ backgroundImage: `url(${textureCream})`, backgroundSize: 'cover' }}
          />
          
          <div className="container mx-auto px-4 lg:px-8 relative z-10">
            <div className="max-w-3xl mx-auto">
              <span className="font-sans text-[10px] lg:text-xs font-medium uppercase tracking-[0.3em] text-gold mb-4 lg:mb-6 block">
                Information
              </span>
              <h1 className="font-serif text-4xl lg:text-6xl leading-[1.05] mb-8">
                Returns & <span className="italic text-gold">Refunds</span>
              </h1>
              
              <div className="prose prose-lg max-w-none font-sans text-muted-foreground space-y-8 [text-wrap:pretty]">
                <div className="bg-sand border-2 border-forest p-6 mb-8">
                  <p className="text-forest font-medium text-lg m-0 [text-wrap:balance]">
                    <strong>All sales are final.</strong> We sell food and drinks, so we can't take returns or exchanges. If your order arrives damaged, or we sent you the wrong item, we'll make it right.
                  </p>
                </div>

                <div className="space-y-4">
                  <h2 className="font-serif text-2xl text-forest">Return Policy</h2>
                  <p>
                    We don't accept returns or exchanges, and that includes unopened items, clothing, sale items and gift cards.
                  </p>
                </div>

                <div className="space-y-4">
                  <h2 className="font-serif text-2xl text-forest">Damaged or Sent by Mistake</h2>
                  <p>
                    If your order arrives damaged or leaking, or we sent you the wrong item, email <a href="mailto:info@mondaymorning-af.com" className="text-forest underline underline-offset-2">info@mondaymorning-af.com</a> within 48 hours of delivery. Include your order number and photos.
                  </p>
                  <p>
                    We'll replace it, or refund you if we can't. You don't need to send anything back. Please keep the box, the packaging and any broken bottles until we've sorted it out.
                  </p>
                </div>

                <div className="space-y-4">
                  <h2 className="font-serif text-2xl text-forest">Refunds</h2>
                  <p>
                    When we issue a refund, it goes back to your original payment method. Your bank may take a few days to show it.
                  </p>
                </div>

                <div className="space-y-4">
                  <h2 className="font-serif text-2xl text-forest">Contact Us</h2>
                  <p>
                    Questions about an order? We're here to help:<br />
                    <strong className="text-forest">Monday Morning</strong><br />
                    Email: info@mondaymorning-af.com<br />
                    San Diego, California
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Returns;
