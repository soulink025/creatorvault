import { AssetCategory, Asset, Testimonial, FaqItem, ProfessionMetric } from "./types";

export const CATEGORIES: AssetCategory[] = [
  {
    id: "graphic-bundles",
    name: "5000GB+ Graphic Library",
    iconName: "Palette",
    description: "Mega collections of multi-format graphic elements, SVG cut files, device frames, 4K templates, vectors, logos, and raw visual layers.",
    count: "25+ Major Bundles"
  },
  {
    id: "reels-video",
    name: "YouTube & Reels Vault",
    iconName: "Video",
    description: "Pre-rendered, viral, copyright-safe vertical videos and high-fidelity sound tracks ready to deploy for YouTube, Instagram Reels, and TikTok channels.",
    count: "50,000+ Reels & Videos"
  },
  {
    id: "ai-copypaste",
    name: "AI Prompt Blueprints",
    iconName: "BrainCircuit",
    description: "Highly optimized professional ChatGPT & Midjourney prompt suites designed to solve complex analytical, marketing, and illustrative briefs instantly.",
    count: "15,000+ Prompts"
  },
  {
    id: "money-courses",
    name: "Freedom Skill Courses",
    iconName: "Tv",
    description: "Complete, step-by-step masterclasses on digital marketing, Instagram organic content growth, remote freelancing strategy, and language fluency.",
    count: "8+ Full Courses"
  },
  {
    id: "canva-notion",
    name: "Templates & software",
    iconName: "FileCode",
    description: "Done-for-you professional Canva layouts, premium operations databases, premium dev software catalogs, and custom website themes.",
    count: "1,200+ Templates"
  },
  {
    id: "premium-bonuses",
    name: "Ebooks & database Deals",
    iconName: "Database",
    description: "High-tier money-making manual guides, popular audio books library, and geo-targeted industry databases.",
    count: "1,000+ eBooks & bonuses"
  }
];

export const ASSETS: Asset[] = [
  // 5000GB+ Graphic Bundle Packs
  {
    id: "g1",
    categoryId: "graphic-bundles",
    title: "675 GB Ultimate Master Graphic Bundle",
    description: "Pre-organized folders containing absolute highest fidelity vector layouts, gradients, presentation backdrops, and asset layers.",
    fileFormat: "Drive folder",
    badge: "5000GB+ Core"
  },
  {
    id: "g2",
    categoryId: "graphic-bundles",
    title: "14,000+ Modern T-Shirt Graphic Canvas (Parts 1-5)",
    description: "Ready-to-print clothing illustrations, streetwear layouts, typography grids, and merchandising mock vectors.",
    fileFormat: "SVG & PNG",
    badge: "Print-on-Demand"
  },
  {
    id: "g3",
    categoryId: "graphic-bundles",
    title: "1,500+ Vector Logo Templates & 13,000 Flat Icons",
    description: "Modular brand identity concepts, business emblem mockups, SVG cut files, and general UI/UX visual indicators.",
    fileFormat: "AI, SVG, PSD"
  },
  {
    id: "g4",
    categoryId: "graphic-bundles",
    title: "1,000+ Premium Flyers & 600+ Professional Business Cards",
    description: "Instant drag-and-drop marketing flyers, corporate visiting card files, dynamic menu cards, and digital vouchers.",
    fileFormat: "InDesign & PSD",
    badge: "Saves Days"
  },
  {
    id: "g5",
    categoryId: "graphic-bundles",
    title: "900+ Google Ads Banners & 150+ T-Shirt Mockups",
    description: "Pre-configured display ad grid layouts matching universal target web ratios, along with dynamic clothing presentation renders.",
    fileFormat: "Direct Google Drive Link"
  },

  // Reels & Video Vault
  {
    id: "r1",
    categoryId: "reels-video",
    title: "13,000+ High-Engagement Lifestyle & Luxury Reels",
    description: "Hyper-viral reels focusing on modern supercars, extreme yacht travels, luxury real estate plots, and modern office workspaces.",
    fileFormat: ".MP4 4K Video",
    badge: "Viral Pack"
  },
  {
    id: "r2",
    categoryId: "reels-video",
    title: "9,000+ Art, Craft & Satisfying Tools Reels (Parts 1-7)",
    description: "Calm ASMR, custom wooden working craft processes, satisfiying kinetic sand flows, and abstract fluid acrylic painting tracks.",
    fileFormat: ".MP4 Cloud Links"
  },
  {
    id: "r3",
    categoryId: "reels-video",
    title: "5,000+ Bollywood, Kapil Sharma & Hindi Standup Clips",
    description: "Pre-cut, high contrast comedy video sets designed to gain rapid engagement hooks on national pages.",
    fileFormat: "Mobile Ready"
  },
  {
    id: "r4",
    categoryId: "reels-video",
    title: "1,000+ Shark Tank & Smart Tech Startup Lessons Blocks",
    description: "Best pitches, strategic business insights, motivational money loops, and educational subtitles overlays.",
    fileFormat: ".MP4 HD Bundle"
  },
  {
    id: "r5",
    categoryId: "reels-video",
    title: "2,200+ Gym, Fitness & High-Stamina Reels",
    description: "Hardcore weightlifting sessions, dietary routine overlays, fitness model stock videos, and motivational quotes.",
    fileFormat: "Ready-To-Run Clips"
  },
  {
    id: "r6",
    categoryId: "reels-video",
    title: "500+ Deep AI Tech, Astronomy Space & Universe Reels",
    description: "Futuristic space exploration, robotic intelligence conceptual frames, cosmic stars trails, and high fidelity visuals.",
    fileFormat: "Cloud sync",
    badge: "High CPM Niches"
  },

  // AI Prompt Blueprints
  {
    id: "p1",
    categoryId: "ai-copypaste",
    title: "15,000+ Master ChatGPT Prompts System",
    description: "Carefully structured direct prompt commands for immediate copy-pasting to generate landing pages, write direct copy, and build code blocks.",
    fileFormat: "Integrated Sheets",
    badge: "Best Seller"
  },
  {
    id: "p2",
    categoryId: "ai-copypaste",
    title: "999+ Ultimate Copypaste Customer Support Commands",
    description: "Saves hours in client support, automated CRM bots setups, and responsive administrative email feedback chains.",
    fileFormat: "Notion Format"
  },

  // Freedom Skill Courses
  {
    id: "c1",
    categoryId: "money-courses",
    title: "Instagram Growth Mastery Course (Complete Step-by-Step)",
    description: "Secrets to going from 0 to 100,000 organically. Cover exact video algorithm rules, hashtag structures, profile optimization.",
    fileFormat: "Complete Video Course",
    badge: "Most Value"
  },
  {
    id: "c2",
    categoryId: "money-courses",
    title: "Freelancing From Home & Make Money Curriculum",
    description: "How to source US/UK high-ticket clients, write winning pitching outlines on Upwork/Fiverr, and securely bill thousands monthly.",
    fileFormat: "Masterclass Guides"
  },
  {
    id: "c3",
    categoryId: "money-courses",
    title: "Ultimate Spoken English & Confidence Course",
    description: "Step-by-step native pronunciation guide, business client speech habits, and high-stakes presentation loops.",
    fileFormat: "E-Learning Suite"
  },
  {
    id: "c4",
    categoryId: "money-courses",
    title: "Complete Digital Marketing Multi-Module Course",
    description: "A complete curriculum describing SEO mechanisms, Facebook pixel tracking, funnel configurations, and cold email loops.",
    fileFormat: "Video & PDF Bundle"
  },

  // Templates & Software
  {
    id: "t1",
    categoryId: "canva-notion",
    title: "Pre-Built Premium Canva Templates & Landing Packages",
    description: "Instant customizable grids for social media banners, marketing posters, presentation slide structures, and digital vouchers.",
    fileFormat: "Canva Link Vault"
  },
  {
    id: "t2",
    categoryId: "canva-notion",
    title: "Premium website Themes and Plugins Pack",
    description: "High-speed WordPress elements, premium custom themes, Elementor custom layouts, and automated sales landing page templates.",
    fileFormat: "Zip Files Download"
  },

  // Ebooks & Premium Bonuses
  {
    id: "b1",
    categoryId: "premium-bonuses",
    title: "1,000+ Digital Products & Ebooks library Bundle",
    description: "Massive library covering health hacks, personal development tactics, agency playbooks, e-commerce, and SaaS launching frameworks.",
    fileFormat: "Lifetime PDF Library",
    badge: "Resell Rights"
  },
  {
    id: "b2",
    categoryId: "premium-bonuses",
    title: "132+ Extensive B2B Marketing Databases",
    description: "Targeted lists containing verified emails, business locations, and industry classifications to scale cold email pipeline instantly.",
    fileFormat: "Excel Sheets",
    badge: "B2B Lead gen"
  },
  {
    id: "b3",
    categoryId: "premium-bonuses",
    title: "6,000+ KIND High Fidelity Activity Worksheets",
    description: "Comprehensive children worksheets, coloring layouts, mathematical puzzles, letters tracking guides suitable for commercial Amazon KDP.",
    fileFormat: "High fidelity PDF",
    badge: "Amazon KDP Ready"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test1",
    name: "Subhasish Das",
    role: "Freelance Graphic Designer, Kolkata",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&h=150&q=80",
    rating: 5,
    content: "The 675GB Graphic Bundle is an absolute goldmine! I work with 12+ local clients in West Bengal, and these direct raw vector assets have reduced my design turnaround time from 3 days to under 4 hours. Buying this for ₹249 is the best career decision of 2026.",
    verified: true,
    tag: "Designers"
  },
  {
    id: "test2",
    name: "Priyanka Banerjee",
    role: "Digital Content Creator, Howrah",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&h=150&q=80",
    rating: 5,
    content: "I manage three Instagram theme pages representing tech and travel. The 13,000+ Luxury Reels and 500+ Deep AI Tech Reels sorted my schedule completely. My main page crossed 85K followers last week! Best investment for West Bengal creators.",
    verified: true,
    tag: "Content Creators"
  },
  {
    id: "test3",
    name: "Anirban Dutta",
    role: "Co-Founder, Salt Lake Digital Solutions",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&h=150&q=80",
    rating: 5,
    content: "At our software agency in Salt Lake, we use the ChatGPT prompt library and the Premium Website Themes pack daily. Instead of coding templates from scratch, we build mockups for international clients in minutes. Instant ROI!",
    verified: true,
    tag: "Agencies"
  },
  {
    id: "test4",
    name: "Deblina Mukherjee",
    role: "Social Media Manager, Siliguri",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80",
    rating: 5,
    content: "The Spoken English course and business contract kits inside the PDF are fantastic. Clients are always impressed by how professional my pitches sound. The 9,000+ Art & Craft Reels alone are worth way more than the ₹249 price tag.",
    verified: true,
    tag: "Freelancers"
  },
  {
    id: "test5",
    name: "Sourav Halder",
    role: "YouTube Channel Operator, Asansol",
    avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=150&h=150&q=80",
    rating: 5,
    content: "I run a faceless comedy channel and a tech news page. The 5,000+ Kapil Sharma clips and standup segment clips are already pre-cut and fully optimized. Views have skyrocketed over 400% this month. Recommended to all Indian page owners!",
    verified: true,
    tag: "Content Creators"
  },
  {
    id: "test6",
    name: "Rituparna Roy",
    role: "Merchandise Store Owner, Durgapur",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&h=150&q=80",
    rating: 5,
    content: "Using the 14,000+ T-Shirt Graphic Canvas, I launched my custom apparel line in West Bengal. I don't have to hire expensive illustrators; I just tweak these direct SVG layers on Canva. Highly practical and legally safe.",
    verified: true,
    tag: "Designers"
  },
  {
    id: "test7",
    name: "Rajesh Sen",
    role: "Shopify Dropshipper, Hooghly",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80",
    rating: 5,
    content: "For running my Indian dropshipping business, the 900+ Google Banner Ads templates and 15,000+ ChatGPT prompt library are incredibly valuable. I drafted all my Facebook copy and ad designs in just one afternoon, spending only ₹249 instead of thousands on marketing agencies.",
    verified: true,
    tag: "E-Commerce"
  },
  {
    id: "test8",
    name: "Sanjana Poddar",
    role: "D2C Brand Owner (Saree Boutique), Kolkata",
    avatar: "https://images.unsplash.com/photo-1534751516642-a131fed10495?auto=format&fit=crop&w=150&h=150&q=80",
    rating: 5,
    content: "We sell traditional handloom sarees online from Kolkata. Sourcing high-quality social templates and custom Canva flyers was hard, but the templates section inside the Vault has solved it. Post designs are done in 2 minutes, and our Ad conversions spiked 40%!",
    verified: true,
    tag: "E-Commerce"
  },
  {
    id: "test9",
    name: "Joydeep Mukherjee",
    role: "Amazon KDP Publisher, Kharagpur",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=150&h=150&q=80",
    rating: 5,
    content: "I publish low-content activity journals on Amazon KDP. The 6,000+ KIND activity worksheets and SVG vectors are amazing as ready-to-use interiors. I have already listed several coloring templates and math books. Ultimate passive income hack for West Bengal publishers!",
    verified: true,
    tag: "E-Commerce"
  }
];

export const FAQS: FaqItem[] = [
  {
    id: "faq1",
    question: "What is Creator Vault 2026, and how does it works?",
    answer: "Welcome to Creator Vault 2026 – a complete digital skill library! Inside, you receive a master structured PDF document containing active cloud storage links to all asset categories: Graphic bundles, ChatGPT prompts, massive reels, courses, and premium software codes. You simply open the PDF on any device, click any direct item, and download or copy it instantly."
  },
  {
    id: "faq2",
    question: "Do I have to download all 5,000+ GB at once?",
    answer: "No, absolutely not. All assets are organized inside permanent, secure cloud repositories (Google Drive, Mega, etc.). Your device remains clean. You only click and download the individual files, reels, or layouts you need at any moment on your desktop, phone, or tablet."
  },
  {
    id: "faq3",
    question: "How do I make a purchase and receive my PDF Catalog?",
    answer: "Our checkout process is instantaneous and fully secure. Just click any of the 'Unlock Instant Access' buttons, enter your name and email, and complete payment using your preferred secure method (UPI, Credit/Debit Card, Netbanking). Upon successful processing, your master PDF containing the lifetime Google Drive links will be unlocked instantly on your screen and dispatched to your email."
  },
  {
    id: "faq4",
    question: "Is there a monthly or annual subscription fee?",
    answer: "No subscription ever. This is a one-time payment of INR 249 (special launch price) that gives you full, permanent access to the existing 2026 library and all future content additions we upload throughout the year."
  },
  {
    id: "faq5",
    question: "What rights do these assets come with?",
    answer: "All items include comprehensive standard and Commercial licensing permissions. You can utilize the visual elements, soundtracks, videos, and templates for client contracts, corporate marketing, personal reels channels, or e-commerce packaging without attribution. Select items like the 1,000+ eBooks even include fully transferable resell rights!"
  }
];

export const PROFESSION_METRICS: ProfessionMetric[] = [
  {
    id: "designer",
    name: "Brand & UI Designer",
    hourlyRate: 500,
    assetsNeeded: "T-Shirt Grids, SVGs, Business Cards, Ad Banners",
    traditionalCost: 35000,
    hoursSpent: 40
  },
  {
    id: "marketer",
    name: "Digital Marketer / agency",
    hourlyRate: 600,
    assetsNeeded: "ChatGPT Prompts, 132+ Lead Bases, Landing Themes",
    traditionalCost: 28000,
    hoursSpent: 30
  },
  {
    id: "creator",
    name: "Video / Reels Creator",
    hourlyRate: 450,
    assetsNeeded: "13K Luxury Reels, 9K Art Reels, Sound FX, YT Bundles",
    traditionalCost: 25000,
    hoursSpent: 35
  }
];
