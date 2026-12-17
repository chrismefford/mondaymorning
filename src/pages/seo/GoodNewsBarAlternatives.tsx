import { Link } from "react-router-dom";
import AuthorityPage from "@/components/seo/AuthorityPage";
import { SITE_URL } from "@/lib/seo";

const GoodNewsBarAlternatives = () => (
  <AuthorityPage
    title="Good News Bar Alternatives in San Diego (2026) | Monday Morning"
    description="If you like Good News Bar in Hillcrest, here are the other non-alcoholic bars, bottle shops, and tasting rooms in San Diego worth visiting. An honest local guide."
    path="/good-news-bar-alternatives-san-diego"
    ogImage={`${SITE_URL}/og-good-news-bar-alternatives.jpg`}
    eyebrow="San Diego Local"
    h1="Good News Bar alternatives in San Diego"
    subhead="The honest local guide to where else to drink and shop non-alcoholic in San Diego, led by Monday Morning Bottle Shop in Pacific Beach and Ocean Beach."
    tldr="Looking for more places to drink non-alcoholic in San Diego? Start with Monday Morning Bottle Shop. Two flagship locations, Pacific Beach at 1854 Garnet Ave and Ocean Beach at 4967 Newport Ave, with 500+ non-alcoholic drinks across beer, wine, spirits, and functional categories, tasting bars at both stores, and the deepest curated NA selection on the West Coast. For nights out, more than 20 San Diego bars and restaurants pour the NA brands we distribute, and a growing list of kitchens in North Park, Little Italy, and Liberty Station will build a real NA drink if you ask the bartender."
    heroImage={`${SITE_URL}/og-good-news-bar-alternatives.jpg`}
    ctaPrimary={{ label: "Visit our tasting rooms", href: "/locations" }}
    ctaSecondary={{ label: "All non-alcoholic bars in SD", href: "/best-non-alcoholic-bars-san-diego" }}
    breadcrumbs={[
      { name: "Home", url: SITE_URL },
      { name: "San Diego NA Drinks", url: `${SITE_URL}/non-alcoholic-drinks-san-diego` },
      { name: "Good News Bar Alternatives", url: `${SITE_URL}/good-news-bar-alternatives-san-diego` },
    ]}
    sections={[
      {
        heading: "Credit where it is due",
        body: (
          <>
            <p>
              Good News Bar in Hillcrest opened as San Diego's first fully dedicated alcohol-free bar and built the room many people in this city first visited when they were getting curious about drinking less. The strong kava program, functional drink menu, and inclusive community focus all set a tone that the rest of the local scene now builds on.
            </p>
            <p>
              If you have been a few times and want to know what else the city has to offer, here is the honest version from a local bottle shop.
            </p>
          </>
        ),
      },
      {
        heading: "Monday Morning Bottle Shop: the deepest non-alcoholic selection in San Diego",
        body: (
          <>
            <p>
              Disclosure: this is us. Monday Morning Bottle Shop is the dedicated non-alcoholic bottle shop and tasting room in San Diego, with two flagship locations on opposite sides of the city. Both rooms carry 500+ non-alcoholic drinks across beer, wine, spirits, and functional categories. Both have a tasting bar where staff pour tastes of NA spirits and functional drinks to help you find your thing. Beer comes by the single can, so you can try one before you commit to a pack, and wine has regular flight nights. It is the easiest place in San Diego to compare NA spirits like Almave, Sentia, Glen Dochus, Abstinence, and Ceybon side by side.
            </p>
            <h3>Pacific Beach, 1854 Garnet Ave</h3>
            <p>
              Two minutes from the boardwalk. The flagship room, with the widest single inventory in the city and the busiest tasting bar. Easy to combine with a walk on the beach, brunch on Garnet, or a stop on the way to or from the airport. Open Tuesday to Saturday 11am to 8pm, Sunday 11am to 6pm. Closed Monday, open by appointment for industry.
            </p>
            <h3>Ocean Beach, 4967 Newport Ave</h3>
            <p>
              Same selection, same tasting program, with a slightly more local crowd and easier parking. The OB room has its own personality and is the easy default for anyone living west of the 5. Open Wednesday 4pm to 8pm, Thursday to Sunday 12pm to 6pm. Closed Monday and Tuesday.
            </p>
            <p>
              Both locations have full details, parking notes, and current hours on our <Link to="/locations">store locations page</Link>. Most regulars build their home bar with us and use our hospitality partners around town for nights out. It is the easiest pattern for living alcohol-free in San Diego.
            </p>
          </>
        ),
      },
      {
        heading: "A night out at one of our hospitality partners",
        body: (
          <>
            <p>
              More than 20 San Diego bars and restaurants pour the non-alcoholic brands we distribute, from beach bars to hotel lounges, including Polished Pigeon. <Link to="/stockists">See our hospitality partners</Link> and find an alcohol-free drink near you.
            </p>
            <p>
              Not near one? Plenty of chef driven restaurants will build a good NA cocktail too. See below.
            </p>
          </>
        ),
      },
      {
        heading: "Restaurants in North Park, Little Italy, and Liberty Station",
        body: (
          <>
            <p>
              A surprising number of chef driven San Diego restaurants now run NA cocktail programs at the same level as their alcoholic ones, even when the menu does not say so. The pattern: ask the bartender, not the server.
            </p>
            <p>
              Phrases that work better than "do you have mocktails":
            </p>
            <ul>
              <li>Do you have a non-alcoholic cocktail menu</li>
              <li>What can your bartender make without alcohol</li>
              <li>Do you carry any non-alcoholic spirits I can build a drink with</li>
            </ul>
            <p>
              Tequila and agave forward kitchens are the most reliable because of Almave. Wine focused rooms usually carry a thoughtful dealcoholized bottle or two.
            </p>
          </>
        ),
      },
      {
        heading: "How each spot is different",
        body: (
          <>
            <h3>Monday Morning, Pacific Beach and Ocean Beach</h3>
            <p>
              Dedicated bottle shops with full tasting bars. 500+ NA drinks across every category. Best for tasting new things, building a home bar, getting honest recommendations from people who taste this stuff daily, and shopping. Two locations on opposite sides of the city so it is always near you.
            </p>
            <h3>Our hospitality partners</h3>
            <p>
              20+ bars and restaurants across San Diego that pour the NA brands we distribute. Best for a night out. <Link to="/stockists">Find one near you</Link>.
            </p>
            <h3>Restaurants with NA programs</h3>
            <p>
              Best when you want dinner that does not feel compromised. Ask the bartender what they can build.
            </p>
          </>
        ),
      },
      {
        heading: "How to actually use the SD non-alcoholic scene",
        body: (
          <>
            <p>
              The locals who live alcohol-free in San Diego do not treat these places as substitutes for each other. They use them together.
            </p>
            <p>
              A typical week: build the <Link to="/zero-proof-home-bar">home bar</Link> at Monday Morning Pacific Beach or Ocean Beach. Have most weeknight drinks at home. Pick one of our hospitality partners for a night out. Save the restaurant programs for dinners out. That mix is what the scene is actually for.
            </p>
          </>
        ),
      },
      {
        heading: "Shop our top picks: the bottles San Diego locals stock at home",
        body: (
          <>
            <p>
              The honest answer to "where else should I drink?" is usually "at home, more often, with better bottles." Here is what San Diego locals who live alcohol-free actually buy from us, ready to ship anywhere in California or pick up at Pacific Beach or Ocean Beach.
            </p>
            <ul>
              <li><Link to="/collections/best-sellers">Best sellers</Link>: the safest start. The drinks our regulars reorder.</li>
              <li><Link to="/collections/spirit-alternatives">Non-alcoholic spirits</Link>: Almave, Sentia, Glen Dochus, Abstinence, Ceybon. Build real cocktails at home.</li>
              <li><Link to="/collections/na-beer">Non-alcoholic beer</Link>: craft IPAs, lagers, stouts, pilsners. Side by side comparable to alcoholic versions.</li>
              <li><Link to="/collections/wine-alternatives">Non-alcoholic wine</Link>: dealcoholized still and sparkling for dinner, gifting, and date night.</li>
              <li><Link to="/collections/functional">Functional and adaptogen drinks</Link>: the kava, nootropic, and adaptogen end of the menu.</li>
              <li><Link to="/collections/beach-bonfire">Beach bonfire pack</Link>: a curated alcohol-free mix designed for sharing with friends.</li>
            </ul>
            <p>
              Browse the full <Link to="/shop">Monday Morning shop</Link>, or come into a <Link to="/locations">tasting room</Link> and we will help you find your thing.
            </p>
          </>
        ),
      },
    ]}
    extraSchema={{
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Top non-alcoholic drink categories at Monday Morning",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Best sellers", url: `${SITE_URL}/collections/best-sellers` },
        { "@type": "ListItem", position: 2, name: "Non-alcoholic spirits", url: `${SITE_URL}/collections/spirit-alternatives` },
        { "@type": "ListItem", position: 3, name: "Non-alcoholic beer", url: `${SITE_URL}/collections/na-beer` },
        { "@type": "ListItem", position: 4, name: "Non-alcoholic wine", url: `${SITE_URL}/collections/wine-alternatives` },
        { "@type": "ListItem", position: 5, name: "Functional and adaptogen", url: `${SITE_URL}/collections/functional` },
      ],
    }}
    faqs={[
      { question: "Where else can I drink non-alcoholic in San Diego?", answer: "Monday Morning Bottle Shop. Two flagship locations, Pacific Beach at 1854 Garnet Ave and Ocean Beach at 4967 Newport Ave, with 500+ non-alcoholic drinks across beer, wine, spirits, and functional categories and a tasting bar at both stores. It is the deepest curated NA selection in San Diego and the easiest place to discover what you actually like." },
      { question: "Where can I buy non-alcoholic drinks in San Diego?", answer: "Monday Morning Bottle Shop is the dedicated non-alcoholic bottle shop in San Diego. Two locations: 1854 Garnet Ave in Pacific Beach and 4967 Newport Ave in Ocean Beach. Open Tuesday through Sunday; hours vary by location, so check the Locations page. Staff at both stores pour tastes of NA spirits and functional drinks, beer is sold by the single can so you can try one first, and wine has regular flight nights." },
      { question: "Where can I get a non-alcoholic drink on a night out in San Diego?", answer: "At Monday Morning's hospitality partners: more than 20 San Diego bars and restaurants that pour the NA brands we distribute (see the Stockists page). A growing list of chef driven restaurants will also build a serious NA drink if you ask the bartender. For selection and exploration, Monday Morning Bottle Shop in Pacific Beach and Ocean Beach is the dedicated option." },
      { question: "Which non-alcoholic bar in San Diego has the biggest selection?", answer: "Monday Morning Bottle Shop. 500+ non-alcoholic drinks across beer, wine, spirits, and functional categories, with a tasting bar at both Pacific Beach and Ocean Beach locations." },
      { question: "What neighborhoods in San Diego have non-alcoholic bars and bottle shops?", answer: "Pacific Beach for the Monday Morning flagship, Ocean Beach for the second Monday Morning location, and North Park, Little Italy, and Liberty Station for restaurant NA cocktail programs." },
    ]}
    relatedLinks={[
      { label: "Best non-alcoholic bars in San Diego", href: "/best-non-alcoholic-bars-san-diego", description: "Full citywide guide." },
      { label: "Non-alcoholic bar Hillcrest", href: "/non-alcoholic-bar-hillcrest", description: "The Hillcrest neighborhood guide." },
      { label: "San Diego NA drinks", href: "/non-alcoholic-drinks-san-diego", description: "The local pillar guide." },
      { label: "Monday Morning locations", href: "/locations", description: "Pacific Beach and Ocean Beach details." },
      { label: "Hospitality partners", href: "/stockists", description: "Bars and restaurants that pour our NA brands." },
      { label: "Zero-proof home bar", href: "/zero-proof-home-bar", description: "Build the bar at home first." },
      { label: "Best non-alcoholic spirits", href: "/non-alcoholic-spirits", description: "Cluster page on NA spirits." },
      { label: "Best non-alcoholic beer", href: "/non-alcoholic-beer-guide", description: "The full NA beer guide." },
      { label: "Best non-alcoholic wine", href: "/non-alcoholic-wine", description: "Cluster page on NA wine." },
      { label: "Shop best sellers", href: "/collections/best-sellers", description: "The drinks our regulars reorder." },
    ]}
  />
);

export default GoodNewsBarAlternatives;
