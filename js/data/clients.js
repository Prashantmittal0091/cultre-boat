/**
 * Cultre Boat — Client Roster & Case Study Data
 * --------------------------------------------------------------------------
 * Extracted from cultreboat.com/social-scroll (52 real client partners) and
 * enriched with structured categories, service scopes, and brief narratives
 * for interactive filtering and case-study inspection.
 *
 * Interview Tip: Adding or editing a client here automatically updates the
 * category counts, filter pills, and roster grid on work.html.
 */

window.CultreBoat = window.CultreBoat || {};

window.CultreBoat.CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'fashion', label: 'Fashion' },
  { id: 'accessories', label: 'Accessories' },
  { id: 'lifestyle', label: 'Lifestyle' },
  { id: 'beauty', label: 'Beauty' },
  { id: 'food', label: 'Food' },
  { id: 'decor', label: 'Decor / Home' },
  { id: 'creators', label: 'Creators' }
];

window.CultreBoat.CLIENTS = [
  {
    id: 'pernias-pop-up-shop',
    name: "Pernia's Pop-Up Shop",
    category: 'fashion',
    categoryLabel: 'Fashion',
    scope: ['Social Media', 'Creative Direction', 'Campaigns'],
    featured: true,
    theme: 'fashion',
    image: 'assets/images/work-fashion.webp',
    metric: 'Multi-designer luxury retail storytelling',
    summary: 'Built high-impact editorial social calendars, designer spotlight reels, and seasonal campaign narratives for India’s premier luxury fashion destination.'
  },
  {
    id: 'devans-coffee',
    name: 'Devans Coffee',
    category: 'food',
    categoryLabel: 'Food',
    scope: ['Brand Strategy', 'Social Media', 'Visual Design'],
    featured: true,
    theme: 'food',
    image: 'assets/images/work-coffee.webp',
    metric: 'Heritage roastery modernized for digital audiences',
    summary: 'Translated a legacy Delhi coffee roastery into a warm, sensory digital presence through brew guides, heritage storytelling, and community engagement.'
  },
  {
    id: 'dmodot',
    name: 'Dmodot',
    category: 'accessories',
    categoryLabel: 'Accessories',
    scope: ['Social Media', 'PR & Influencers', 'Content Creation'],
    featured: true,
    theme: 'acc',
    image: 'assets/images/work-footwear.webp',
    metric: 'Craftsmanship-led footwear & celebrity placements',
    summary: 'Positioned artisanal leather footwear through sleek product editorial, stylist sourcing, and creator-led wardrobe styling.'
  },
  {
    id: 'koe-beauty',
    name: 'Koe Beauty',
    category: 'beauty',
    categoryLabel: 'Beauty',
    scope: ['Brand Identity', 'Social Media', 'Creator Seeding'],
    featured: true,
    theme: 'beauty',
    image: 'assets/images/work-beauty.webp',
    metric: 'Cohesive launch & skincare education system',
    summary: 'Crafted a clean, modern visual vocabulary and educational beauty content pillar designed to build trust and repeat community engagement.'
  },
  {
    id: 'samatvam-by-anjali-bhaskar',
    name: 'Samatvam by Anjali Bhaskar',
    category: 'decor',
    categoryLabel: 'Decor / Home',
    scope: ['Creative Direction', 'Social Media', 'Print & Digital'],
    featured: true,
    theme: 'decor',
    image: 'assets/images/work-decor.webp',
    metric: 'Editorial showcase for handcrafted home objects',
    summary: 'Elevated artisanal home decor collections with gallery-inspired layouts, material storytelling, and exhibition-ready visual guidelines.'
  },
  {
    id: 'dayal-opticals',
    name: 'Dayal Opticals',
    category: 'lifestyle',
    categoryLabel: 'Lifestyle',
    scope: ['Social Media', 'PR', 'Campaign Strategy'],
    featured: true,
    theme: 'life',
    image: 'assets/images/work-eyewear.webp',
    metric: 'Luxury eyewear positioning across retail & social',
    summary: 'Blended heritage optical authority with contemporary fashion-forward eyewear edits and targeted press/stylist outreach.'
  },
  { id: '52-north-realty', name: '52 North Realty', category: 'lifestyle', categoryLabel: 'Lifestyle', scope: ['Brand Strategy', 'Digital Design'] },
  { id: 'aashima-behl', name: 'Aashima Behl', category: 'fashion', categoryLabel: 'Fashion', scope: ['Social Media', 'PR'] },
  { id: 'amayra-by-bagrecha-gems', name: 'Amayra by Bagrecha Gems', category: 'accessories', categoryLabel: 'Accessories', scope: ['Social Media', 'Visual Design'] },
  { id: 'amiraah', name: 'Amiraah', category: 'fashion', categoryLabel: 'Fashion', scope: ['Social Media', 'PR'] },
  { id: 'blister-hand', name: 'Blister Hand', category: 'creators', categoryLabel: 'Creators', scope: ['Brand Identity', 'Social Media'] },
  { id: 'buta', name: 'Buta', category: 'fashion', categoryLabel: 'Fashion', scope: ['Social Media', 'Content Creation'] },
  { id: 'dhartii', name: 'Dhartii', category: 'fashion', categoryLabel: 'Fashion', scope: ['Brand Strategy', 'Social Media'] },
  { id: 'diviya-kapoor', name: 'Diviya Kapoor', category: 'creators', categoryLabel: 'Creators', scope: ['PR', 'Creator Strategy'] },
  { id: 'ebisu', name: 'Ebisu', category: 'food', categoryLabel: 'Food', scope: ['Social Media', 'Visual Design'] },
  { id: 'everest-base-camp', name: 'Everest Base Camp', category: 'lifestyle', categoryLabel: 'Lifestyle', scope: ['Content Creation', 'Social Media'] },
  { id: 'fashionably-pernia', name: 'Fashionably Pernia', category: 'creators', categoryLabel: 'Creators', scope: ['Creative Consultancy', 'Social Media'] },
  { id: 'gaon-restaurants', name: 'Gaon Restaurants', category: 'food', categoryLabel: 'Food', scope: ['Brand Identity', 'Social Media'] },
  { id: 'gazal-gupta', name: 'Gazal Gupta', category: 'fashion', categoryLabel: 'Fashion', scope: ['PR', 'Celebrity Sourcing', 'Social'] },
  { id: 'gur-organics', name: 'Gur Organics', category: 'beauty', categoryLabel: 'Beauty', scope: ['Brand Positioning', 'Social Media'] },
  { id: 'healix', name: 'Healix', category: 'lifestyle', categoryLabel: 'Lifestyle', scope: ['Visual Identity', 'Digital Design'] },
  { id: 'intiki', name: 'Intiki', category: 'decor', categoryLabel: 'Decor / Home', scope: ['Social Media', 'Visual Vocabulary'] },
  { id: 'kalista-studio', name: 'Kalista Studio', category: 'fashion', categoryLabel: 'Fashion', scope: ['PR', 'Social Media'] },
  { id: 'kelby-huston', name: 'Kelby Huston', category: 'creators', categoryLabel: 'Creators', scope: ['Digital Creation', 'Social'] },
  { id: 'kritika-dawar', name: 'Kritika Dawar', category: 'fashion', categoryLabel: 'Fashion', scope: ['PR', 'Editorial Calendar'] },
  { id: 'liz-paul', name: 'Liz Paul', category: 'fashion', categoryLabel: 'Fashion', scope: ['Social Media', 'PR'] },
  { id: 'love-to-bag', name: 'Love To Bag', category: 'accessories', categoryLabel: 'Accessories', scope: ['Social Media', 'Stylist Placements'] },
  { id: 'luxury-ampersand-frolics', name: 'Luxury Ampersand Frolics Group', category: 'lifestyle', categoryLabel: 'Lifestyle', scope: ['Brand Strategy', 'PR'] },
  { id: 'masala-synergy', name: 'Masala Synergy', category: 'food', categoryLabel: 'Food', scope: ['Content Creation', 'Social Media'] },
  { id: 'miri-kiri', name: 'Miri Kiri', category: 'decor', categoryLabel: 'Decor / Home', scope: ['Brand Identity', 'Social Media'] },
  { id: 'nidhika-shekhar', name: 'Nidhika Shekhar', category: 'fashion', categoryLabel: 'Fashion', scope: ['PR', 'Celebrity Sourcing'] },
  { id: 'nupur-gulati', name: 'Nupur Gulati', category: 'creators', categoryLabel: 'Creators', scope: ['Creative Direction', 'Social'] },
  { id: 'oddcat', name: 'Oddcat', category: 'accessories', categoryLabel: 'Accessories', scope: ['Brand Identity', 'Social Media'] },
  { id: 'okami', name: 'Okami', category: 'food', categoryLabel: 'Food', scope: ['Social Media', 'Visual Design'] },
  { id: 'pankhuri-jain', name: 'Pankhuri Jain', category: 'creators', categoryLabel: 'Creators', scope: ['Social Media', 'PR'] },
  { id: 'picture-time', name: 'Picture Time', category: 'lifestyle', categoryLabel: 'Lifestyle', scope: ['Brand Strategy', 'Digital Design'] },
  { id: 'poppy-paro', name: 'Poppy Paro', category: 'fashion', categoryLabel: 'Fashion', scope: ['Social Media', 'Content Creation'] },
  { id: 'rasaiem-luxury', name: 'Rasaiem Luxury', category: 'beauty', categoryLabel: 'Beauty', scope: ['Brand Positioning', 'Social Media'] },
  { id: 'sahibba-k-anand', name: 'Sahibba K Anand', category: 'creators', categoryLabel: 'Creators', scope: ['PR', 'Social Media'] },
  { id: 'sewtable-clothing', name: 'Sewtable Clothing', category: 'fashion', categoryLabel: 'Fashion', scope: ['Social Media', 'Visual Design'] },
  { id: 'shaadi-ka-ladoo', name: 'Shaadi Ka Ladoo', category: 'lifestyle', categoryLabel: 'Lifestyle', scope: ['Brand Strategy', 'Social Media'] },
  { id: 'shakuntlam-xclusif', name: 'Shakuntlam Xclusif', category: 'fashion', categoryLabel: 'Fashion', scope: ['PR', 'Social Media'] },
  { id: 'supria-munjal', name: 'Supria Munjal', category: 'fashion', categoryLabel: 'Fashion', scope: ['PR', 'Stylist Relations'] },
  { id: 'tania-israni', name: 'Tania Israni', category: 'creators', categoryLabel: 'Creators', scope: ['Social Media', 'Content Creation'] },
  { id: 'tarini-vij', name: 'Tarini Vij', category: 'fashion', categoryLabel: 'Fashion', scope: ['PR', 'Social Media'] },
  { id: 'taruna-seth', name: 'Taruna Seth', category: 'fashion', categoryLabel: 'Fashion', scope: ['Social Media', 'Campaigns'] },
  { id: 'the-belgian-fries-co', name: 'The Belgian Fries Co', category: 'food', categoryLabel: 'Food', scope: ['Social Media', 'Visual Design'] },
  { id: 'the-box-boutique', name: 'The Box Boutique', category: 'decor', categoryLabel: 'Decor / Home', scope: ['Brand Strategy', 'Social Media'] },
  { id: 'the-monk', name: 'The Monk', category: 'food', categoryLabel: 'Food', scope: ['Social Media', 'Digital Design'] },
  { id: 'vasansi-jaipur', name: 'Vasansi Jaipur', category: 'fashion', categoryLabel: 'Fashion', scope: ['Social Media', 'PR', 'Campaigns'] },
  { id: 'waby-saby', name: 'Waby Saby', category: 'decor', categoryLabel: 'Decor / Home', scope: ['Visual Identity', 'Social Media'] },
  {
    id: 'zevar-by-geeta',
    name: 'Zevar by Geeta',
    category: 'accessories',
    categoryLabel: 'Accessories',
    scope: ['Social Media', 'PR', 'Celebrity Campaigns'],
    metric: 'Janhvi Kapoor × Zevar by Geeta ("Nagina") campaign',
    summary: 'Directed cinematic, nostalgia-inspired fine jewelry storytelling featuring Janhvi Kapoor—blending editorial reels, celebrity PR placements, and luxury social craft.'
  }
];
