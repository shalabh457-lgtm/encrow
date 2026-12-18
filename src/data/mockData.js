export const CATEGORIES = [
  "Graphics & Design",
  "Digital Marketing",
  "Writing & Translation",
  "Video & Animation",
  "Music & Audio",
  "Programming & Tech",
  "Business",
  "Lifestyle",
  "AI Services"
];

export const INITIAL_GIGS = [
  {
    id: "021",
    username: "webdesigner_pro",
    rate: "Top Rated Seller",
    description: "I will design a stunning website design for your business",
    title: "I will design a stunning website design for your business",
    img: "https://picsum.photos/seed/gig021/800/400",
    gallery: [
      "https://picsum.photos/seed/gig021/800/400",
      "https://picsum.photos/seed/gig021b/800/400",
      "https://picsum.photos/seed/gig021c/800/400"
    ],
    userImg: "https://i.pravatar.cc/150?u=webdesigner_pro",
    price: 7500,
    starNumber: 45,
    totalStars: 220,
    cat: "Graphics & Design",
    fullDesc: "I specialize in modern, responsive website design that converts visitors into customers. From high-converting landing pages to full corporate multi-page websites, every design is custom, pixel-perfect, mobile-responsive, and delivered fast.",
    country: "India",
    deliveryTime: "3 days",
    revisions: "Unlimited",
    packages: {
      basic: { name: "Basic", price: 7500, delivery: "3 days", revisions: "Unlimited", desc: "1 landing page design, responsive layout, Figma/HTML source file" },
      standard: { name: "Standard", price: 12000, delivery: "5 days", revisions: "Unlimited", desc: "Up to 5 custom designed pages, full responsive, interactive prototypes" },
      premium: { name: "Premium", price: 22000, delivery: "7 days", revisions: "Unlimited", desc: "Complete web app UI/UX design, full design system, production assets & VIP support" }
    }
  },
  {
    id: "022",
    username: "logocreator99",
    rate: "Level 2 Seller",
    description: "I will create a professional logo design for your brand",
    title: "I will create a professional logo design for your brand",
    img: "https://picsum.photos/seed/gig022/800/400",
    gallery: [
      "https://picsum.photos/seed/gig022/800/400",
      "https://picsum.photos/seed/gig022b/800/400",
      "https://picsum.photos/seed/gig022c/800/400"
    ],
    userImg: "https://i.pravatar.cc/150?u=logocreator99",
    price: 2000,
    starNumber: 60,
    totalStars: 295,
    cat: "Graphics & Design",
    fullDesc: "I will craft a unique and creative logo design for your business, startup, or personal brand. You'll receive multiple initial concepts, high-resolution vector source files, 3D mockups, and unlimited revisions until you are completely thrilled with the final result.",
    country: "India",
    deliveryTime: "2 days",
    revisions: "Unlimited",
    packages: {
      basic: { name: "Basic", price: 2000, delivery: "2 days", revisions: "Unlimited", desc: "2 initial logo concepts, PNG + JPEG high resolution" },
      standard: { name: "Standard", price: 3500, delivery: "3 days", revisions: "Unlimited", desc: "4 premium concepts, full vector source files (AI, EPS, SVG), 3D mockup" },
      premium: { name: "Premium", price: 6000, delivery: "4 days", revisions: "Unlimited", desc: "Complete brand identity kit, logo, stationery design, social media kit" }
    }
  },
  {
    id: "023",
    username: "wpress_expert",
    rate: "Top Rated Seller",
    description: "I will build a fast and secure WordPress website for you",
    title: "I will build a fast and secure WordPress website for you",
    img: "https://picsum.photos/seed/gig023/800/400",
    userImg: "https://i.pravatar.cc/150?u=wpress_expert",
    price: 5500,
    starNumber: 38,
    totalStars: 185,
    cat: "Programming & Tech",
    fullDesc: "Need a professional WordPress website? I will build a fully customized, mobile-friendly, and SEO-optimized WordPress site using premium themes and best practice plugins. Includes speed optimization, SSL setup, and admin training.",
    country: "India",
    deliveryTime: "4 days",
    revisions: "5",
    packages: {
      basic: { name: "Basic", price: 5500, delivery: "4 days", revisions: "5", desc: "3 page responsive WordPress site, contact form, basic SEO" },
      standard: { name: "Standard", price: 9500, delivery: "6 days", revisions: "Unlimited", desc: "Up to 8 pages, WooCommerce integration or blog, caching and security setup" },
      premium: { name: "Premium", price: 18000, delivery: "10 days", revisions: "Unlimited", desc: "Complete custom eCommerce or portal, payment gateway, speed audit score 95+" }
    }
  },
  {
    id: "001",
    username: "aliyar",
    rate: "Top Rated Seller",
    description: "I will create a responsive modern web application",
    title: "I will create a responsive modern web application",
    img: "https://picsum.photos/seed/gig001/800/400",
    userImg: "https://i.pravatar.cc/150?u=aliyar",
    price: 4000,
    starNumber: 20,
    totalStars: 100,
    cat: "Programming & Tech",
    fullDesc: "Welcome to my gig! I specialize in building responsive, lightning fast modern web applications with React, Tailwind, and Node.js. With over 6 years in fullstack development, I guarantee clean code, optimal performance, and bug-free delivery.",
    country: "India",
    deliveryTime: "3 days",
    revisions: "Unlimited",
    packages: {
      basic: { name: "Basic", price: 4000, delivery: "3 days", revisions: "Unlimited", desc: "Single page React application with responsive CSS" },
      standard: { name: "Standard", price: 8000, delivery: "5 days", revisions: "Unlimited", desc: "Full frontend React SPA with state management and API integration" },
      premium: { name: "Premium", price: 15000, delivery: "7 days", revisions: "Unlimited", desc: "Fullstack web app with backend API, database and authentication" }
    }
  },
  {
    id: "006",
    username: "designmaster",
    rate: "Level 2 Seller",
    description: "I will design a modern minimalist brand identity",
    title: "I will design a modern minimalist brand identity",
    img: "https://picsum.photos/seed/gig006/800/400",
    userImg: "https://i.pravatar.cc/150?u=designmaster",
    price: 2500,
    starNumber: 42,
    totalStars: 200,
    cat: "Graphics & Design",
    fullDesc: "I will create a unique, professional, and modern logo and visual brand identity for your business or personal brand. You will receive multiple initial concepts and unlimited revisions until you are completely in love with the look.",
    country: "India",
    deliveryTime: "2 days",
    revisions: "Unlimited",
    packages: {
      basic: { name: "Basic", price: 2500, delivery: "2 days", revisions: "Unlimited", desc: "Minimalist logo concept with color palette and font pairings" },
      standard: { name: "Standard", price: 4500, delivery: "3 days", revisions: "Unlimited", desc: "3 concepts, vector source files, typography guide and icon pack" },
      premium: { name: "Premium", price: 9000, delivery: "5 days", revisions: "Unlimited", desc: "Full brand style guide book (PDF), logo variations, social assets" }
    }
  },
  {
    id: "007",
    username: "creativepixel",
    rate: "Top Rated Seller",
    description: "I will create stunning social media post designs",
    title: "I will create stunning social media post designs",
    img: "https://picsum.photos/seed/gig007/800/400",
    userImg: "https://i.pravatar.cc/150?u=creativepixel",
    price: 2000,
    starNumber: 55,
    totalStars: 270,
    cat: "Graphics & Design",
    fullDesc: "Get eye-catching social media designs for Instagram, LinkedIn, Facebook, and Twitter. Each post is custom crafted to elevate your brand presence and maximize engagement with your audience.",
    country: "India",
    deliveryTime: "1 day",
    revisions: "Unlimited",
    packages: {
      basic: { name: "Basic", price: 2000, delivery: "1 day", revisions: "Unlimited", desc: "3 high-engagement post designs in 1080x1080 format" },
      standard: { name: "Standard", price: 4000, delivery: "2 days", revisions: "Unlimited", desc: "9 carousel post designs, story templates + editable Canva links" },
      premium: { name: "Premium", price: 8000, delivery: "4 days", revisions: "Unlimited", desc: "Full monthly pack: 20 posts + 10 story covers + hashtag strategy" }
    }
  },
  {
    id: "008",
    username: "seo_ninja",
    rate: "Top Rated Seller",
    description: "I will rank your website on Google first page with SEO",
    title: "I will rank your website on Google first page with SEO",
    img: "https://picsum.photos/seed/gig008/800/400",
    userImg: "https://i.pravatar.cc/150?u=seo_ninja",
    price: 6000,
    starNumber: 74,
    totalStars: 360,
    cat: "Digital Marketing",
    fullDesc: "Complete monthly Search Engine Optimization (SEO) service to boost your Google rankings, drive organic qualified traffic, and grow your revenue. Includes comprehensive technical audit, high-DA backlinks, on-page optimization, and competitor analysis.",
    country: "India",
    deliveryTime: "5 days",
    revisions: "3",
    packages: {
      basic: { name: "Basic", price: 6000, delivery: "5 days", revisions: "3", desc: "Full on-page SEO audit + fixing meta tags for up to 10 pages" },
      standard: { name: "Standard", price: 11000, delivery: "10 days", revisions: "Unlimited", desc: "On-page + Technical SEO fix + 25 high DA manual authority backlinks" },
      premium: { name: "Premium", price: 21000, delivery: "14 days", revisions: "Unlimited", desc: "Complete 360 SEO campaign, keyword dominance, 60 backlinks + rank report" }
    }
  },
  {
    id: "009",
    username: "adwords_pro",
    rate: "Level 2 Seller",
    description: "I will set up and optimize your Google Ads PPC campaign",
    title: "I will set up and optimize your Google Ads PPC campaign",
    img: "https://picsum.photos/seed/gig009/800/400",
    userImg: "https://i.pravatar.cc/150?u=adwords_pro",
    price: 4500,
    starNumber: 31,
    totalStars: 150,
    cat: "Digital Marketing",
    fullDesc: "Certified Google Ads specialist. I will create and optimize high-converting Search, Display, and Performance Max campaigns with negative keywords, laser audience targeting, and ad copy that maximizes your ROAS.",
    country: "India",
    deliveryTime: "3 days",
    revisions: "Unlimited",
    packages: {
      basic: { name: "Basic", price: 4500, delivery: "3 days", revisions: "Unlimited", desc: "1 Search campaign setup with up to 25 keywords & negative list" },
      standard: { name: "Standard", price: 8500, delivery: "5 days", revisions: "Unlimited", desc: "2 full campaigns + conversion tracking setup + 7 days ad monitoring" },
      premium: { name: "Premium", price: 16000, delivery: "10 days", revisions: "Unlimited", desc: "Complete PPC funnel, remarketing, A/B ad split testing & 14 days optimization" }
    }
  },
  {
    id: "010",
    username: "content_queen",
    rate: "Top Rated Seller",
    description: "I will write high converting SEO blog posts and articles",
    title: "I will write high converting SEO blog posts and articles",
    img: "https://picsum.photos/seed/gig010/800/400",
    userImg: "https://i.pravatar.cc/150?u=content_queen",
    price: 1500,
    starNumber: 88,
    totalStars: 435,
    cat: "Writing & Translation",
    fullDesc: "Experienced copywriter and journalist. I write captivating, research-backed, and 100% human-crafted articles that inform readers and rank prominently on search engines. Guaranteed plagiarism-free and grammatically flawless.",
    country: "India",
    deliveryTime: "2 days",
    revisions: "Unlimited",
    packages: {
      basic: { name: "Basic", price: 1500, delivery: "2 days", revisions: "Unlimited", desc: "1000 words SEO optimized blog post with focus keyword research" },
      standard: { name: "Standard", price: 3000, delivery: "3 days", revisions: "Unlimited", desc: "2500 words deep-dive comprehensive guide with formatting & royalty-free images" },
      premium: { name: "Premium", price: 5500, delivery: "5 days", revisions: "Unlimited", desc: "5x 1000-word articles topic cluster pack for content marketing dominance" }
    }
  },
  {
    id: "011",
    username: "polyglot_expert",
    rate: "Top Rated Seller",
    description: "I will translate your English documents to Spanish, German or French",
    title: "I will translate your English documents to Spanish, German or French",
    img: "https://picsum.photos/seed/gig011/800/400",
    userImg: "https://i.pravatar.cc/150?u=polyglot_expert",
    price: 1800,
    starNumber: 52,
    totalStars: 260,
    cat: "Writing & Translation",
    fullDesc: "Native multilingual speaker with 8+ years of professional translation experience. Accurate, culturally adapted, and proofread manual translation for legal, commercial, medical, or creative text.",
    country: "India",
    deliveryTime: "1 day",
    revisions: "Unlimited",
    packages: {
      basic: { name: "Basic", price: 1800, delivery: "1 day", revisions: "Unlimited", desc: "Up to 500 words manual translation with proofreading" },
      standard: { name: "Standard", price: 3500, delivery: "2 days", revisions: "Unlimited", desc: "Up to 1,500 words with cultural localization and formatting" },
      premium: { name: "Premium", price: 7000, delivery: "3 days", revisions: "Unlimited", desc: "Up to 3,500 words official or technical translation with dual proofreaders" }
    }
  },
  {
    id: "012",
    username: "video_editor_fx",
    rate: "Top Rated Seller",
    description: "I will edit cinematic YouTube videos, Reels and TikToks",
    title: "I will edit cinematic YouTube videos, Reels and TikToks",
    img: "https://picsum.photos/seed/gig012/800/400",
    userImg: "https://i.pravatar.cc/150?u=video_editor_fx",
    price: 3500,
    starNumber: 66,
    totalStars: 325,
    cat: "Video & Animation",
    fullDesc: "Professional video editor with mastery over Premiere Pro and After Effects. I will transform raw footage into dynamic, retention-focused video with sound design, color grading, pacing, and motion graphics.",
    country: "India",
    deliveryTime: "2 days",
    revisions: "Unlimited",
    packages: {
      basic: { name: "Basic", price: 3500, delivery: "2 days", revisions: "Unlimited", desc: "Up to 60-second viral Short / Reel with captions, music & sound effects" },
      standard: { name: "Standard", price: 7000, delivery: "3 days", revisions: "Unlimited", desc: "Up to 5-minute engaging YouTube video with b-roll, motion graphics, audio mastering" },
      premium: { name: "Premium", price: 14000, delivery: "5 days", revisions: "Unlimited", desc: "Up to 15-minute documentary / high-production video with color grading & custom intros" }
    }
  },
  {
    id: "013",
    username: "motion_craft",
    rate: "Level 2 Seller",
    description: "I will create 2D animated explainer videos for your startup",
    title: "I will create 2D animated explainer videos for your startup",
    img: "https://picsum.photos/seed/gig013/800/400",
    userImg: "https://i.pravatar.cc/150?u=motion_craft",
    price: 8000,
    starNumber: 29,
    totalStars: 140,
    cat: "Video & Animation",
    fullDesc: "Turn complex ideas into compelling 2D animated stories! Includes professional voiceover, script assistance, background music, character animations, and custom branding tailored to your product.",
    country: "India",
    deliveryTime: "4 days",
    revisions: "Unlimited",
    packages: {
      basic: { name: "Basic", price: 8000, delivery: "4 days", revisions: "Unlimited", desc: "30-second 2D animation with AI voiceover and background music" },
      standard: { name: "Standard", price: 14000, delivery: "6 days", revisions: "Unlimited", desc: "60-second custom animation with professional human voiceover and storyboard" },
      premium: { name: "Premium", price: 24000, delivery: "8 days", revisions: "Unlimited", desc: "90-second full custom premium animation with character rigs and sound design" }
    }
  },
  {
    id: "014",
    username: "beatmaker_pro",
    rate: "Top Rated Seller",
    description: "I will produce custom music beats and audio tracks",
    title: "I will produce custom music beats and audio tracks",
    img: "https://picsum.photos/seed/gig014/800/400",
    userImg: "https://i.pravatar.cc/150?u=beatmaker_pro",
    price: 3000,
    starNumber: 47,
    totalStars: 230,
    cat: "Music & Audio",
    fullDesc: "Music producer with 10+ years experience across Hip Hop, Pop, EDM, Lo-Fi, and Cinematic orchestral scores. Full commercial rights, WAV master, and stem trackouts included.",
    country: "India",
    deliveryTime: "2 days",
    revisions: "Unlimited",
    packages: {
      basic: { name: "Basic", price: 3000, delivery: "2 days", revisions: "Unlimited", desc: "1 custom beat (MP3 + WAV) for personal or streaming use" },
      standard: { name: "Standard", price: 6000, delivery: "3 days", revisions: "Unlimited", desc: "Full exclusive beat with separated trackout stems and commercial license" },
      premium: { name: "Premium", price: 12000, delivery: "5 days", revisions: "Unlimited", desc: "Full original song production, mixing, mastering, radio-ready delivery" }
    }
  },
  {
    id: "015",
    username: "voiceover_studio",
    rate: "Top Rated Seller",
    description: "I will record a warm professional studio voiceover",
    title: "I will record a warm professional studio voiceover",
    img: "https://picsum.photos/seed/gig015/800/400",
    userImg: "https://i.pravatar.cc/150?u=voiceover_studio",
    price: 2200,
    starNumber: 95,
    totalStars: 470,
    cat: "Music & Audio",
    fullDesc: "Recorded inside a broadcast-grade soundproof whisper booth using Neumann U87 microphone. Perfect for commercials, explainer videos, audiobooks, phone IVRs, and podcast intros.",
    country: "India",
    deliveryTime: "1 day",
    revisions: "Unlimited",
    packages: {
      basic: { name: "Basic", price: 2200, delivery: "1 day", revisions: "Unlimited", desc: "Up to 150 words recorded in HQ WAV with basic noise reduction" },
      standard: { name: "Standard", price: 4200, delivery: "2 days", revisions: "Unlimited", desc: "Up to 350 words, commercial rights, full master processing" },
      premium: { name: "Premium", price: 7500, delivery: "2 days", revisions: "Unlimited", desc: "Up to 750 words, full broadcast rights, timed audio sync to video" }
    }
  },
  {
    id: "016",
    username: "fullstack_dev",
    rate: "Top Rated Seller",
    description: "I will build a custom MERN stack web app with API and database",
    title: "I will build a custom MERN stack web app with API and database",
    img: "https://picsum.photos/seed/gig016/800/400",
    userImg: "https://i.pravatar.cc/150?u=fullstack_dev",
    price: 15000,
    starNumber: 33,
    totalStars: 162,
    cat: "Programming & Tech",
    fullDesc: "Senior full stack software engineer. I develop scalable, secure, and responsive web platforms with React/Next.js, Node.js, Express, MongoDB/PostgreSQL, and Docker. Complete CI/CD deployment on AWS or Vercel.",
    country: "India",
    deliveryTime: "7 days",
    revisions: "Unlimited",
    packages: {
      basic: { name: "Basic", price: 15000, delivery: "7 days", revisions: "Unlimited", desc: "Frontend React app with REST API backend and authentication" },
      standard: { name: "Standard", price: 28000, delivery: "12 days", revisions: "Unlimited", desc: "Full MERN application, CRUD data flows, admin dashboard, cloud deployment" },
      premium: { name: "Premium", price: 50000, delivery: "18 days", revisions: "Unlimited", desc: "Enterprise SaaS MVP, payments, real-time sockets, role-based access control" }
    }
  },
  {
    id: "017",
    username: "biz_consultant",
    rate: "Top Rated Seller",
    description: "I will write an investor ready business plan and financial model",
    title: "I will write an investor ready business plan and financial model",
    img: "https://picsum.photos/seed/gig017/800/400",
    userImg: "https://i.pravatar.cc/150?u=biz_consultant",
    price: 9000,
    starNumber: 41,
    totalStars: 200,
    cat: "Business",
    fullDesc: "MBA graduate & former venture capital analyst. I will construct a comprehensive business plan including executive summary, market research, competitor matrix, SWOT analysis, and 5-year financial projections.",
    country: "India",
    deliveryTime: "5 days",
    revisions: "Unlimited",
    packages: {
      basic: { name: "Basic", price: 9000, delivery: "5 days", revisions: "Unlimited", desc: "Executive summary, company analysis & market landscape summary" },
      standard: { name: "Standard", price: 16000, delivery: "7 days", revisions: "Unlimited", desc: "Full 25-page business plan + 3-year financial model with Excel tables" },
      premium: { name: "Premium", price: 28000, delivery: "10 days", revisions: "Unlimited", desc: "Investor pitch deck + 5-year dynamic model + investor Q&A prep guide" }
    }
  },
  {
    id: "018",
    username: "legal_advisor",
    rate: "Level 2 Seller",
    description: "I will draft GDPR privacy policy, terms of service and contracts",
    title: "I will draft GDPR privacy policy, terms of service and contracts",
    img: "https://picsum.photos/seed/gig018/800/400",
    userImg: "https://i.pravatar.cc/150?u=legal_advisor",
    price: 3500,
    starNumber: 27,
    totalStars: 130,
    cat: "Business",
    fullDesc: "Qualified legal consultant specializing in tech, eCommerce, and corporate agreements. I draft custom, legally binding contracts, NDA agreements, and web compliance documents to protect your venture.",
    country: "India",
    deliveryTime: "2 days",
    revisions: "Unlimited",
    packages: {
      basic: { name: "Basic", price: 3500, delivery: "2 days", revisions: "Unlimited", desc: "GDPR Privacy Policy & Cookie Policy tailored to your website" },
      standard: { name: "Standard", price: 6500, delivery: "3 days", revisions: "Unlimited", desc: "Full website compliance bundle: Privacy Policy + Terms of Service + Disclaimer" },
      premium: { name: "Premium", price: 12000, delivery: "4 days", revisions: "Unlimited", desc: "Custom business contract or Client Service Agreement + NDA" }
    }
  },
  {
    id: "019",
    username: "fitcoach_mike",
    rate: "Level 2 Seller",
    description: "I will create a personalized workout and meal plan",
    title: "I will create a personalized workout and meal plan",
    img: "https://picsum.photos/seed/gig019/800/400",
    userImg: "https://i.pravatar.cc/150?u=fitcoach_mike",
    price: 3500,
    starNumber: 30,
    totalStars: 145,
    cat: "Lifestyle",
    fullDesc: "Certified personal trainer and sports nutritionist. I will create a fully customized workout routine and nutritious meal plan based on your exact body metrics, dietary preferences, and fitness goals.",
    country: "India",
    deliveryTime: "3 days",
    revisions: "Unlimited",
    packages: {
      basic: { name: "Basic", price: 3500, delivery: "3 days", revisions: "Unlimited", desc: "4-week custom gym or home workout routine with video exercise guides" },
      standard: { name: "Standard", price: 6000, delivery: "4 days", revisions: "Unlimited", desc: "4-week workout program + personalized calorie & macro meal breakdown" },
      premium: { name: "Premium", price: 10000, delivery: "5 days", revisions: "Unlimited", desc: "12-week transformation blueprint + supplement guide + weekly WhatsApp check-in" }
    }
  },
  {
    id: "003",
    username: "iam_xeeshan",
    rate: "Level 2 Seller",
    description: "I will create digital marketing agency website with AI integrations",
    title: "I will create digital marketing agency website with AI integrations",
    img: "https://picsum.photos/seed/gig003/800/400",
    userImg: "https://i.pravatar.cc/150?u=iam_xeeshan",
    price: 6500,
    starNumber: 10,
    totalStars: 48,
    cat: "AI Services",
    fullDesc: "Looking to establish your agency in the modern AI era? I will design a modern, high converting agency website integrated with AI lead capture bots and automated email sequences.",
    country: "India",
    deliveryTime: "2 days",
    revisions: "Unlimited",
    packages: {
      basic: { name: "Basic", price: 6500, delivery: "2 days", revisions: "Unlimited", desc: "Modern 3-page agency landing page with contact form" },
      standard: { name: "Standard", price: 11000, delivery: "4 days", revisions: "Unlimited", desc: "Multi-page agency site with portfolio case studies & AI appointment scheduler" },
      premium: { name: "Premium", price: 19000, delivery: "6 days", revisions: "Unlimited", desc: "Complete agency suite with client onboarding portal and automated email flows" }
    }
  },
  {
    id: "020",
    username: "ai_wizard",
    rate: "Top Rated Seller",
    description: "I will build a custom AI chatbot for your business",
    title: "I will build a custom AI chatbot for your business",
    img: "https://picsum.photos/seed/gig020/800/400",
    userImg: "https://i.pravatar.cc/150?u=ai_wizard",
    price: 32000,
    starNumber: 20,
    totalStars: 96,
    cat: "AI Services",
    fullDesc: "I will build an AI-powered conversational assistant trained directly on your business documents, PDFs, and website knowledge base using Claude / GPT-4. Embeddable on your site, WhatsApp, or Slack with human handoff capability.",
    country: "India",
    deliveryTime: "7 days",
    revisions: "3",
    packages: {
      basic: { name: "Basic", price: 32000, delivery: "7 days", revisions: "3", desc: "Custom trained AI chatbot embedded on your website with 50 FAQ data sources" },
      standard: { name: "Standard", price: 55000, delivery: "10 days", revisions: "5", desc: "Advanced RAG chatbot + WhatsApp integration + lead capture & CRM webhook" },
      premium: { name: "Premium", price: 85000, delivery: "14 days", revisions: "Unlimited", desc: "Enterprise AI multi-agent workflow: customer support, appointment booking & analytics" }
    }
  }
];

export const INITIAL_USERS = [
  {
    _id: "u1",
    username: "demo_seller",
    email: "seller@trustplus.com",
    password: "password123",
    country: "India",
    phone: "+91 98765 43210",
    desc: "Award-winning designer & full-stack architect with over 8 years experience building digital products.",
    isSeller: true,
    walletBalance: 0,
    rating: 4.9,
    memberSince: "Jan 2022",
    skills: ["React", "UI/UX", "WordPress", "Node.js", "Brand Strategy"]
  },
  {
    _id: "u2",
    username: "demo_buyer",
    email: "buyer@trustplus.com",
    password: "password123",
    country: "United States",
    phone: "+1 555 123 4567",
    desc: "Tech founder seeking premier talent for web development and growth marketing.",
    isSeller: false,
    walletBalance: 0,
    memberSince: "Aug 2023",
    skills: ["Product Management", "Growth"]
  }
];

export const INITIAL_ORDERS = [
  {
    id: "ORD-9481",
    gigId: "021",
    gigTitle: "I will design a stunning website design for your business",
    gigCover: "https://picsum.photos/seed/gig021/800/400",
    sellerUsername: "webdesigner_pro",
    buyerUsername: "demo_buyer",
    packageType: "Standard",
    price: 12000,
    status: "Escrow Funded - In Progress",
    orderedAt: "2026-10-21",
    deliveryDue: "2026-10-26",
    escrowLocked: true
  },
  {
    id: "ORD-8312",
    gigId: "022",
    gigTitle: "I will create a professional logo design for your brand",
    gigCover: "https://picsum.photos/seed/gig022/800/400",
    sellerUsername: "logocreator99",
    buyerUsername: "demo_buyer",
    packageType: "Basic",
    price: 2000,
    status: "Delivered - Pending Approval",
    orderedAt: "2026-10-18",
    deliveryDue: "2026-10-20",
    escrowLocked: true
  }
];

export const HERO_IMAGES = [
  "/assets/images/hero1.png",
  "/assets/images/hero2.png",
  "/assets/images/hero3.png",
  "/assets/images/hero4.png",
  "/assets/images/hero5.png",
  "/assets/images/hero6.png"
];

export const CURRENCIES = {
  INR: { code: 'INR', symbol: '₹', locale: 'en-IN', label: '₹ INR' },
  USD: { code: 'USD', symbol: '$', locale: 'en-US', label: '$ USD' },
  EUR: { code: 'EUR', symbol: '€', locale: 'de-DE', label: '€ EUR' },
  GBP: { code: 'GBP', symbol: '£', locale: 'en-GB', label: '£ GBP' }
};

export const FALLBACK_EXCHANGE_RATES = {
  INR: 1,
  USD: 0.0118,
  EUR: 0.0109,
  GBP: 0.0093
};

export function formatPrice(price, currency = 'INR', rates = FALLBACK_EXCHANGE_RATES) {
  const num = Number(price);
  if (isNaN(num)) return `₹${price || 0}`;
  const meta = CURRENCIES[currency] || CURRENCIES.INR;
  const rate = rates?.[currency] ?? FALLBACK_EXCHANGE_RATES[currency] ?? 1;
  const converted = currency === 'INR' ? Math.round(num) : Number((num * rate).toFixed(2));
  return (
    meta.symbol +
    converted.toLocaleString(meta.locale, {
      minimumFractionDigits: currency === 'INR' ? 0 : 2,
      maximumFractionDigits: currency === 'INR' ? 0 : 2
    })
  );
}
