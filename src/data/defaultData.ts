import { PortfolioData } from '../types';

export const initialPortfolioData: PortfolioData = {
  hero: {
    handwrittenGreeting: "Hi, I’m Olivia Hoang ✨",
    mainTitle: "PORTFOLIO",
    subtitle: "Professional Communication (Advertising) & Art Direction",
    description: "I've finished my Professional Communication Bachelor (advertising) while independently building my own business with my team, a journey that has grounded my understanding of strategy, storytelling, and the responsibility behind every idea I bring to life.",
    profileImage: "/images/avatar.JPG", // stylish portrait
    badgeText: "Available for Art Direction & Strategic Campaigns"
  },
  about: {
    heading: "About me",
    subheading: "Strategic Storyteller • Art Director • Brand Builder",
    handwrittenQuote: "shaping how people feel, think, and connect ✦",
    bioParagraphs: [
      "Hi, I’m Olivia Hoang. I've finished my Professional Communication Bachelor (advertising) while independently building my own business with my team, a journey that has grounded my understanding of strategy, storytelling, and the responsibility behind every idea I bring to life. My path toward becoming an art director has never been accidental. It grew from a long-standing curiosity about human behavior, the emotional architecture behind communication, and the way visual narratives can shape how people feel, think, and connect.",
      "I am not drawn to repetition or experiences that fade quickly. I grow by exploring new directions with intention, discipline, and self-awareness. My ambition is steady, not impulsive and I pursue it with a sustainable mindset. Everything I create is designed to serve a purpose, to communicate clearly, and to hold its value beyond the moment it is seen.",
      "This portfolio is a record of the projects, decisions, and defining transitions that have shaped my creative identity and the principles that continue to guide the work I aspire to make."
    ],
    education: [
      {
        institution: "RMIT",
        degree: "Bachelor of Professional Communication (Advertising major)"
      }
    ],
    hardSoftSkills: [
      "Strategic Planning",
      "Project Management",
      "Persuasive Communication",
      "Academic Writing and Research",
      "Critical Thinking",
      "Time Management",
      "Social Media Content Creation",
      "Advertising Campaign Management",
      "Photography",
      "Adaptability to Various Working Styles"
    ],
    softwareSkills: [
      "Adobe Lightroom",
      "Adobe Illustrator",
      "Adobe Indesign",
      "Microsoft",
      "Canva",
      "Procreate"
    ],
    stats: [
      { label: "Business & Campaign Reach", value: "100K+", color: "pink" },
      { label: "Brand Strategy Impact", value: "95%", color: "tiffany" },
      { label: "Art Direction Projects", value: "20+", color: "green" },
      { label: "Audience Engagement", value: "85%", color: "orange" }
    ],
    skills: [
      {
        category: "Art Direction",
        items: ["Creative Direction", "Visual Storytelling", "Brand Identity", "Moodboarding", "Set Architecture"],
        color: "pink"
      },
      {
        category: "Advertising Strategy",
        items: ["Consumer Psychology", "Campaign Messaging", "Strategic Planning", "Emotional Architecture", "Content Strategy"],
        color: "tiffany"
      },
      {
        category: "Content Production",
        items: ["Short-form Film", "Editorial Photography", "Post-Production", "Color Grading", "Copywriting"],
        color: "green"
      },
      {
        category: "Tools & Software",
        items: ["Adobe Premiere Pro", "Photoshop", "Lightroom", "Figma", "CapCut Pro", "Canva"],
        color: "orange"
      }
    ],
    polaroidImages: [
      {
        url: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop",
        caption: "Art Directing Campaign Set 📸",
        rotation: "-rotate-2"
      },
      {
        url: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800&auto=format&fit=crop",
        caption: "Strategy & Moodboard Studio ✨",
        rotation: "rotate-3"
      },
      {
        url: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=800&auto=format&fit=crop",
        caption: "Visual Storytelling Shoot 🌆",
        rotation: "-rotate-1"
      }
    ]
  },
  experiences: [
    {
      id: "exp-1",
      role: "Brand & Creative Lead",
      company: "Carne Gemstone",
      period: "2024 — PRESENT",
      location: "Melbourne — Vietnam",
      badgeColor: "pink",
      description: "Built and positioned Carne Gemstone as an accessible premium lifestyle brand, leading brand strategy, visual identity, packaging, and tone of voice.",
      highlights: [
        "Built and positioned Carne Gemstone as an accessible premium lifestyle brand, leading brand strategy, visual identity, logo, packaging and tone of voice while managing a three-member creative team to create a consistent brand experience across every customer touchpoint.",
        "Delivered integrated content and paid media campaigns that generated 8,000–13,800 paid views, 60+ engagements per campaign and 150–600 organic views per post on a ~50,000 VND advertising budget, driving brand awareness, customer enquiries and sales.",
        "Cultivated a loyal customer community through educational content, personalised consultation and relationship-driven communication, increasing customer trust and encouraging repeat purchases every 1–2 months."
      ],
      skills: ["Brand Strategy", "Visual Identity", "Team Leadership", "Paid Media Campaigns", "Customer Community"]
    },
    {
      id: "exp-2",
      role: "Communication Intern",
      company: "RMIT Library",
      period: "2026",
      location: "Melbourne",
      badgeColor: "tiffany",
      description: "Developed an end-to-end Business Communication Plan for the Transnational Student Experience Project and designed audience-centred communication assets.",
      highlights: [
        "Developed an end-to-end Business Communication Plan for the Transnational Student Experience Project by integrating audience research, student journey mapping, communication strategy and creative execution to improve awareness and accessibility of RMIT Library services.",
        "Conducted 10+ guerrilla interviews, behavioural observations, communication audits and benchmarking across RMIT and external learning environments, identifying communication gaps, student pain points and strategic opportunities to attract a broader student audience.",
        "Designed integrated communication assets, including posters, QR-code signage, Instagram content and digital display concepts, translating research insights into audience-centred communication solutions across digital and physical touchpoints.",
        "Collaborated with the Library Business Partner and cross-functional stakeholders to present, defend and refine evidence-based strategic recommendations, ensuring the final communication plan aligned with organisational objectives and user needs."
      ],
      skills: ["Communication Plan", "Guerrilla Research", "Asset Design", "Stakeholder Engagement"]
    },
    {
      id: "exp-3",
      role: "Account Intern",
      company: "AB Creative",
      period: "2023",
      location: "Sai Gon",
      badgeColor: "green",
      description: "Managed end-to-end stakeholder communication across internal teams, clients & KOLs while developing market and competitor analyses.",
      highlights: [
        "Managed end-to-end stakeholder communication across internal teams, clients and KOLs/influencers, coordinating multiple projects simultaneously to ensure campaign deliverables, timelines and client expectations were consistently aligned in a fast-paced agency environment.",
        "Developed market and competitor analyses to generate consumer insights, contributing to communication strategies, campaign proposals, client pitches and budget planning that translated business objectives into commercially viable solutions.",
        "Bridged strategic planning and project execution, collaborating closely with account and creative teams to balance client expectations, creative quality and project feasibility throughout campaign development."
      ],
      skills: ["Stakeholder Management", "KOL Coordination", "Market Analysis", "Client Pitches"]
    },
    {
      id: "exp-4",
      role: "Social Media Executive",
      company: "The Crystal Journal",
      period: "2022 — 2023",
      location: "Sai Gon",
      badgeColor: "orange",
      description: "Generated ~7 million VND monthly revenue through strategic social media content, commercial photography, and end-to-end social media operations.",
      highlights: [
        "Generated approximately 7 million VND in monthly revenue through strategic social media content, customer engagement and online sales across Facebook and Instagram.",
        "Managed end-to-end social media operations, including content planning, commercial product photography, copywriting, customer consultation and direct sales, creating a consistent customer journey from discovery to purchase.",
        "Designed product information cards and visual merchandising materials, strengthening product presentation and enhancing the in-store customer experience.",
        "Provided personalised customer consultations and after-sales support, building trust and encouraging repeat purchases through relationship-driven communication.",
        "Maintained product presentation and inventory standards, ensuring a premium and consistent brand experience across both online and offline touchpoints."
      ],
      skills: ["Social Media Operations", "Commercial Photography", "Copywriting", "Visual Merchandising"]
    },
    {
      id: "exp-5",
      role: "Content Editor",
      company: "NGO Jobs — YBOX",
      period: "2023",
      location: "Vietnam",
      badgeColor: "pink",
      description: "Curated, edited and published employment opportunities for NGOs/NPOs and adapted editorial content into audience-friendly social media formats.",
      highlights: [
        "Curated, edited and published employment opportunities for NGOs, NPOs, government agencies and volunteer organisations, ensuring content accuracy, relevance and editorial quality.",
        "Adapted editorial content into audience-friendly social media formats, improving accessibility and engagement for students and young professionals.",
        "Collaborated with contributors and organisational partners, supporting the publishing process while maintaining clear communication and editorial standards."
      ],
      skills: ["Editorial Content", "Social Media Adaptation", "Content Editing", "Stakeholder Collaboration"]
    },
    {
      id: "exp-6",
      role: "Contributing Writer",
      company: "Hoa Hoc Tro",
      period: "2020",
      location: "Vietnam",
      badgeColor: "tiffany",
      description: "Researched and produced editorial articles covering youth, education and lifestyle topics using audience-focused storytelling techniques.",
      highlights: [
        "Researched and produced editorial articles covering youth, education and lifestyle topics, transforming research into engaging long-form content for publication.",
        "Collaborated with editorial teams to refine content, incorporate feedback and deliver articles aligned with publication standards and deadlines.",
        "Applied audience-focused storytelling techniques to communicate complex ideas in an accessible, engaging and reader-centred manner."
      ],
      skills: ["Editorial Writing", "Storytelling", "Youth & Lifestyle Research", "Publication"]
    }
  ],
  projects: [
    // PART 1: Personal Projects & Quick Briefs
    {
      id: "qb-01",
      title: "Quick Brief 1: “Our Future” - Library Pride Writing and Art Competition",
      category: "Campaign Strategy",
      client: "RMIT Library Pride / Wear It Purple Day",
      year: "2026",
      coverImage: "/images/quick_brief01/image1.avif",
      galleryImages: [
        "/images/quick_brief01/image1.avif"
      ],
      badgeColor: "pink",
      summary: "A purple-dominant fashion poster campaign celebrating and supporting the LGBTQIA+ community through fashion as a universal vehicle of personal expression.",
      concept: "Choosing a purple poster combined with fashion elements aims to celebrate and support the LGBTQIA+ community in a creative and visually compelling way. Purple is the official color of 'Wear It Purple Day,' symbolizing pride, spirit, and unity for LGBTQIA+ youth. Fashion was chosen as the central vehicle because it is a universal form of personal expression—allowing people to showcase their identity, uniqueness, and confidence, which are key aspects of embracing diversity and individuality.",
      challenge: "Visual Appeal & Inclusivity: The dominant use of purple directly aligns with 'Wear It Purple Day,' making the message clear and instantly recognizable. Incorporating fashion elements adds a modern, youthful appeal that resonates with the creative RMIT community.",
      results: [
        "Aligned directly with official 'Wear It Purple Day' brand identity",
        "Youthful, fashion-forward visual appeal for RMIT creative students",
        "Promoted LGBTQIA+ pride, diversity, and self-confidence"
      ],
      tags: ["WearItPurple", "LGBTQIA+", "RMITLibrary", "FashionPoster", "ArtDirection"],
      featured: true,
      projectType: "personal"
    },
    {
      id: "qb-03",
      title: "Quick Brief 03: LEGO – Build the World You Imagine",
      category: "Brand Identity",
      client: "LEGO Group",
      year: "2025",
      coverImage: "/images/QuickBrief03/img1.avif",
      galleryImages: [
        "/images/QuickBrief03/img1.avif",
        "/images/QuickBrief03/img2.avif",
        "/images/QuickBrief03/img3.avif",
        "/images/QuickBrief03/img4.avif",
        "/images/QuickBrief03/img5.avif",
        "/images/QuickBrief03/img6.avif",
        "/images/QuickBrief03/img7.avif",
        "/images/QuickBrief03/img8.avif",
        "/images/QuickBrief03/img9.avif",
        "/images/QuickBrief03/img10.avif",
        "/images/QuickBrief03/img11.avif"
      ],
      badgeColor: "orange",
      summary: "An imaginative brand campaign strategy empowering creators of all ages to build their own worlds brick by brick through play-based storytelling.",
      concept: "'Build the World You Imagine' focuses on unlocking endless creative potential. LEGO is presented not just as a construction toy, but as a boundless medium for self-expression, spatial problem-solving, and emotional storytelling.",
      challenge: "Highlighting play-based learning and self-expression through vibrant primary & pastel color blocks, architectural set framing, and interactive play narratives.",
      results: [
        "11 curated campaign visuals and storyboard assets",
        "Play-based learning & creative storytelling strategy",
        "Multi-generational creative brand engagement"
      ],
      tags: ["LEGO", "BuildTheWorld", "CreativeDirection", "PlayBasedLearning", "CampaignStrategy"],
      featured: true,
      projectType: "personal"
    },
    {
      id: "qb-05",
      title: "Quick Brief 05: Choices Flooring – Room to Live",
      category: "Campaign Strategy",
      client: "Choices Flooring",
      year: "2025",
      coverImage: "/images/QuickBrief05/imga1.avif",
      galleryImages: [
        "/images/QuickBrief05/imga1.avif"
      ],
      badgeColor: "tiffany",
      summary: "Connecting interior flooring spaces with meaningful human moments, everyday warmth, and living comfort.",
      concept: "'Room to Live' positions flooring as the foundation of every home story. It highlights how natural textures, durable warmth, and inviting design support everyday moments.",
      challenge: "Shifting consumer focus from functional utility to emotional resonance, showcasing interior spaces where family, relaxation, and creative living happen naturally.",
      results: [
        "Tactile and human-centered interior brand positioning",
        "Emotional architecture applied to retail flooring solutions"
      ],
      tags: ["ChoicesFlooring", "RoomToLive", "InteriorDesign", "BrandPositioning", "WarmAesthetics"],
      featured: true,
      projectType: "personal"
    },
    {
      id: "proj-tcj",
      title: "The Crystal Journal Shop",
      category: "Photography & Social Strategy",
      client: "The Crystal Journal",
      year: "2024",
      coverImage: "/images/The Crystal Journal/Hình ảnh chụp đăng lên page cùng 1 số bài viết tương tác cao chuyển hóa thành đơn ko cần chạy quảng cáo/Hình ảnh + caption +hashtag + tương tác ok.png",
      galleryImages: [
        "/images/The Crystal Journal/Hình ảnh chụp đăng lên page cùng 1 số bài viết tương tác cao chuyển hóa thành đơn ko cần chạy quảng cáo/Hình ảnh + caption +hashtag + tương tác ok.png",
        "/images/The Crystal Journal/Hình ảnh chụp đăng lên page cùng 1 số bài viết tương tác cao chuyển hóa thành đơn ko cần chạy quảng cáo/IMG_5776.PNG",
        "/images/The Crystal Journal/Hình ảnh chụp đăng lên page cùng 1 số bài viết tương tác cao chuyển hóa thành đơn ko cần chạy quảng cáo/IMG_5777.PNG",
        "/images/The Crystal Journal/Hình ảnh chụp đăng lên page cùng 1 số bài viết tương tác cao chuyển hóa thành đơn ko cần chạy quảng cáo/IMG_5778.PNG",
        "/images/The Crystal Journal/Hình ảnh chụp đăng lên page cùng 1 số bài viết tương tác cao chuyển hóa thành đơn ko cần chạy quảng cáo/IMG_5779.PNG",
        "/images/The Crystal Journal/Hình ảnh chụp đăng lên page cùng 1 số bài viết tương tác cao chuyển hóa thành đơn ko cần chạy quảng cáo/IMG_5780.PNG",
        "/images/The Crystal Journal/Hình ảnh chụp đăng lên page cùng 1 số bài viết tương tác cao chuyển hóa thành đơn ko cần chạy quảng cáo/IMG_5781.PNG",
        "/images/The Crystal Journal/Hình ảnh chụp đăng lên page cùng 1 số bài viết tương tác cao chuyển hóa thành đơn ko cần chạy quảng cáo/IMG_5782.PNG",
        "/images/The Crystal Journal/Hình ảnh chụp đăng lên page cùng 1 số bài viết tương tác cao chuyển hóa thành đơn ko cần chạy quảng cáo/IMG_5783.PNG",
        "/images/The Crystal Journal/Hình ảnh chụp đăng lên page cùng 1 số bài viết tương tác cao chuyển hóa thành đơn ko cần chạy quảng cáo/IMG_5785.PNG",
        "/images/The Crystal Journal/Hình ảnh chụp đăng lên page cùng 1 số bài viết tương tác cao chuyển hóa thành đơn ko cần chạy quảng cáo/IMG_5786.PNG",
        "/images/The Crystal Journal/Hình ảnh chụp đăng lên page cùng 1 số bài viết tương tác cao chuyển hóa thành đơn ko cần chạy quảng cáo/Ảnh chụp Màn hình 2026-07-28 lúc 14.38.15.png",
        "/images/The Crystal Journal/Hình ảnh chụp đăng lên page cùng 1 số bài viết tương tác cao chuyển hóa thành đơn ko cần chạy quảng cáo/Ảnh chụp Màn hình 2026-07-28 lúc 14.38.27.png",
        "/images/The Crystal Journal/Feedbacks của khách do đơn tự bán được/Feedbacks đơn bán từ khách 1.png",
        "/images/The Crystal Journal/Feedbacks của khách do đơn tự bán được/IMG_5788.PNG",
        "/images/The Crystal Journal/Feedbacks của khách do đơn tự bán được/IMG_5789.PNG",
        "/images/The Crystal Journal/Feedbacks của khách do đơn tự bán được/IMG_5790.PNG",
        "/images/The Crystal Journal/Feedbacks của khách do đơn tự bán được/IMG_5791.PNG",
        "/images/The Crystal Journal/Feedbacks của khách do đơn tự bán được/IMG_5792.PNG",
        "/images/The Crystal Journal/Feedbacks của khách do đơn tự bán được/IMG_5793.PNG",
        "/images/The Crystal Journal/Feedbacks của khách do đơn tự bán được/IMG_5794.PNG",
        "/images/The Crystal Journal/Feedbacks của khách do đơn tự bán được/IMG_5795.PNG",
        "/images/The Crystal Journal/Feedbacks của khách do đơn tự bán được/IMG_5796.PNG"
      ],
      collages: [
        {
          id: "collage-high-interaction",
          title: "High Interaction Social Media Posts",
          badge: "High Engagement Organic Content",
          description: "Photos posted on page along with high-interaction posts converting directly to orders without paid ads.",
          images: [
            "/images/The Crystal Journal/Hình ảnh chụp đăng lên page cùng 1 số bài viết tương tác cao chuyển hóa thành đơn ko cần chạy quảng cáo/Hình ảnh + caption +hashtag + tương tác ok.png",
            "/images/The Crystal Journal/Hình ảnh chụp đăng lên page cùng 1 số bài viết tương tác cao chuyển hóa thành đơn ko cần chạy quảng cáo/IMG_5776.PNG",
            "/images/The Crystal Journal/Hình ảnh chụp đăng lên page cùng 1 số bài viết tương tác cao chuyển hóa thành đơn ko cần chạy quảng cáo/IMG_5777.PNG",
            "/images/The Crystal Journal/Hình ảnh chụp đăng lên page cùng 1 số bài viết tương tác cao chuyển hóa thành đơn ko cần chạy quảng cáo/IMG_5778.PNG",
            "/images/The Crystal Journal/Hình ảnh chụp đăng lên page cùng 1 số bài viết tương tác cao chuyển hóa thành đơn ko cần chạy quảng cáo/IMG_5779.PNG",
            "/images/The Crystal Journal/Hình ảnh chụp đăng lên page cùng 1 số bài viết tương tác cao chuyển hóa thành đơn ko cần chạy quảng cáo/IMG_5780.PNG",
            "/images/The Crystal Journal/Hình ảnh chụp đăng lên page cùng 1 số bài viết tương tác cao chuyển hóa thành đơn ko cần chạy quảng cáo/IMG_5781.PNG",
            "/images/The Crystal Journal/Hình ảnh chụp đăng lên page cùng 1 số bài viết tương tác cao chuyển hóa thành đơn ko cần chạy quảng cáo/IMG_5782.PNG",
            "/images/The Crystal Journal/Hình ảnh chụp đăng lên page cùng 1 số bài viết tương tác cao chuyển hóa thành đơn ko cần chạy quảng cáo/IMG_5783.PNG",
            "/images/The Crystal Journal/Hình ảnh chụp đăng lên page cùng 1 số bài viết tương tác cao chuyển hóa thành đơn ko cần chạy quảng cáo/IMG_5785.PNG",
            "/images/The Crystal Journal/Hình ảnh chụp đăng lên page cùng 1 số bài viết tương tác cao chuyển hóa thành đơn ko cần chạy quảng cáo/IMG_5786.PNG",
            "/images/The Crystal Journal/Hình ảnh chụp đăng lên page cùng 1 số bài viết tương tác cao chuyển hóa thành đơn ko cần chạy quảng cáo/Ảnh chụp Màn hình 2026-07-28 lúc 14.38.15.png",
            "/images/The Crystal Journal/Hình ảnh chụp đăng lên page cùng 1 số bài viết tương tác cao chuyển hóa thành đơn ko cần chạy quảng cáo/Ảnh chụp Màn hình 2026-07-28 lúc 14.38.27.png"
          ]
        },
        {
          id: "collage-customer-feedback",
          title: "Customer Feedback from Self-Sold Orders",
          badge: "Organic Order Feedbacks",
          description: "Screenshots of customer chat reviews, purchase satisfaction, and organic sales proof.",
          images: [
            "/images/The Crystal Journal/Feedbacks của khách do đơn tự bán được/Feedbacks đơn bán từ khách 1.png",
            "/images/The Crystal Journal/Feedbacks của khách do đơn tự bán được/IMG_5788.PNG",
            "/images/The Crystal Journal/Feedbacks của khách do đơn tự bán được/IMG_5789.PNG",
            "/images/The Crystal Journal/Feedbacks của khách do đơn tự bán được/IMG_5790.PNG",
            "/images/The Crystal Journal/Feedbacks của khách do đơn tự bán được/IMG_5791.PNG",
            "/images/The Crystal Journal/Feedbacks của khách do đơn tự bán được/IMG_5792.PNG",
            "/images/The Crystal Journal/Feedbacks của khách do đơn tự bán được/IMG_5793.PNG",
            "/images/The Crystal Journal/Feedbacks của khách do đơn tự bán được/IMG_5794.PNG",
            "/images/The Crystal Journal/Feedbacks của khách do đơn tự bán được/IMG_5795.PNG",
            "/images/The Crystal Journal/Feedbacks của khách do đơn tự bán được/IMG_5796.PNG"
          ]
        }
      ],
      badgeColor: "green",
      summary: "E-commerce brand direction, commercial product photography, and organic social content strategy driving natural customer conversions without paid advertising.",
      concept: "Creating an ethereal, spiritual brand identity combining macro crystal photography, tailored captions, hashtag strategies, and direct organic buyer engagement.",
      challenge: "Establishing a high-converting visual identity in a niche market by producing organic high-interaction posts and leveraging authentic customer feedback to drive sales.",
      finalExecution: "High-Interaction Organic Content & Organic Sales Customer Feedbacks",
      rationale: "Organic content strategy combining macro photography, caption copywriting, and social proof through authentic customer chat testimonials.",
      results: [
        "High-Engagement Page Posts: High organic interaction & conversions without paid ads",
        "Organic Customer Feedbacks: 10+ documented positive chat reviews & repeat sales",
        "Revenue Generation: Generated ~7 million VND monthly organic revenue"
      ],
      tags: ["OrganicStrategy", "ProductPhotography", "SocialMediaConversions", "CustomerFeedback", "ECommerce"],
      featured: true,
      projectType: "personal"
    },
    {
      id: "proj-wgac",
      title: "Who Gives A Crap – Good for your bum, great for the world",
      category: "Brand Identity",
      client: "Who Gives A Crap",
      year: "2025",
      coverImage: "/images/WhoGivesACrap/imag1.avif",
      galleryImages: [
        "/images/WhoGivesACrap/imag1.avif",
        "/images/WhoGivesACrap/imag2.avif",
        "/images/WhoGivesACrap/imag3.avif",
        "/images/WhoGivesACrap/imag4.avif",
        "/images/WhoGivesACrap/imag5.avif"
      ],
      badgeColor: "orange",
      summary: "Playful, eco-conscious creative campaign strategy turning everyday toilet paper into a joyful force for global sanitation funding.",
      concept: "Who Gives A Crap donates 50% of profits to help build toilets worldwide. The campaign pairs bold, colorful wrapper pattern designs with cheeky, irreverent copywriting that makes sustainability fun and un-boring.",
      challenge: "Engaging consumers with an everyday commodity product through humor, bold typography, and impactful eco-storytelling.",
      results: [
        "5 high-impact visual campaign concepts & wrappers",
        "Humorous and memorable brand messaging strategy",
        "Purpose-driven advertising connecting sales with sanitation funding"
      ],
      tags: ["WhoGivesACrap", "EcoFriendly", "Copywriting", "BoldTypography", "PurposeBranding"],
      featured: true,
      projectType: "personal"
    },
    {
      id: "proj-lfb",
      title: "Local Fashion Brand Projects",
      category: "Fashion Campaigns",
      client: "Local Independent Fashion Labels",
      year: "2024 — 2025",
      coverImage: "/images/LocalFashionBrandProjects/img (7).avif",
      galleryImages: [
        "/images/LocalFashionBrandProjects/img (1).avif",
        "/images/LocalFashionBrandProjects/img (7).avif",
        "/images/LocalFashionBrandProjects/img (8).avif",
        "/images/LocalFashionBrandProjects/img (9).avif",
        "/images/LocalFashionBrandProjects/img (10).avif",
        "/images/LocalFashionBrandProjects/img (11).avif",
        "/images/LocalFashionBrandProjects/img (12).avif",
        "/images/LocalFashionBrandProjects/img (13).avif",
        "/images/LocalFashionBrandProjects/img (14).avif"
      ],
      badgeColor: "pink",
      summary: "Art direction, editorial lookbooks, commercial photography, and short-form video reels for emerging independent fashion labels.",
      concept: "Blending vintage romanticism with modern Asian Gen-Z minimalism. Utilizing soft lighting, natural movement, and audience-centric campaign visual direction.",
      challenge: "Helping local boutique brands stand out against fast fashion through elevated editorial aesthetics and authentic social storytelling.",
      results: [
        "8+ editorial lookbook shoots completed",
        "High engagement across Instagram & Xiaohongshu reels",
        "Full end-to-end styling, casting, and color grading"
      ],
      tags: ["FashionEditorial", "Lookbook", "ArtDirection", "GenZStyling", "LocalFashion"],
      featured: true,
      projectType: "personal"
    },

    // PART 2: University Projects
    {
      id: "uni-01",
      title: "Art Direction",
      category: "Art Direction",
      client: "RMIT Art Direction Studio",
      year: "2025 — 2026",
      grade: "Final Executions & Creative Rationale",
      coverImage: "/uni_projects/Art Direction (tên clients + final execution + rationale)/image/Untitled - lúc 00.57.23 17 tháng 5, 2026-1.png",
      galleryImages: [
        "/uni_projects/Art Direction (tên clients + final execution + rationale)/image/Untitled - lúc 00.57.23 17 tháng 5, 2026-1.png",
        "/uni_projects/Art Direction (tên clients + final execution + rationale)/image/Untitled - lúc 00.57.23 17 tháng 5, 2026-24.mp4",
        "/uni_projects/Art Direction (tên clients + final execution + rationale)/image/Untitled - lúc 00.57.23 17 tháng 5, 2026-34.mp4",
        "/uni_projects/Art Direction (tên clients + final execution + rationale)/image/Untitled - lúc 00.57.23 17 tháng 5, 2026-35.mp4",
        "/uni_projects/Art Direction (tên clients + final execution + rationale)/image/Untitled - lúc 00.57.23 17 tháng 5, 2026-2.png",
        "/uni_projects/Art Direction (tên clients + final execution + rationale)/image/Untitled - lúc 00.57.23 17 tháng 5, 2026-5.png",
        "/uni_projects/Art Direction (tên clients + final execution + rationale)/image/Untitled - lúc 00.57.23 17 tháng 5, 2026-6.png",
        "/uni_projects/Art Direction (tên clients + final execution + rationale)/image/Untitled - lúc 00.57.23 17 tháng 5, 2026-7.png",
        "/uni_projects/Art Direction (tên clients + final execution + rationale)/image/Untitled - lúc 00.57.23 17 tháng 5, 2026-8.png",
        "/uni_projects/Art Direction (tên clients + final execution + rationale)/image/Untitled - lúc 00.57.23 17 tháng 5, 2026-9.png",
        "/uni_projects/Art Direction (tên clients + final execution + rationale)/image/Untitled - lúc 00.57.23 17 tháng 5, 2026-10.png",
        "/uni_projects/Art Direction (tên clients + final execution + rationale)/image/Untitled - lúc 00.57.23 17 tháng 5, 2026-11.png",
        "/uni_projects/Art Direction (tên clients + final execution + rationale)/image/Untitled - lúc 00.57.23 17 tháng 5, 2026-14.png",
        "/uni_projects/Art Direction (tên clients + final execution + rationale)/image/Untitled - lúc 00.57.23 17 tháng 5, 2026-16.png",
        "/uni_projects/Art Direction (tên clients + final execution + rationale)/image/Untitled - lúc 00.57.23 17 tháng 5, 2026-18-Executions.png",
        "/uni_projects/Art Direction (tên clients + final execution + rationale)/image/Untitled - lúc 00.57.23 17 tháng 5, 2026-19-Executions.png",
        "/uni_projects/Art Direction (tên clients + final execution + rationale)/image/Untitled - lúc 00.57.23 17 tháng 5, 2026-21.png"
      ],
      badgeColor: "pink",
      summary: "Comprehensive art direction coursework featuring visual storyboarding, client brand identity, set design architecture, campaign video reels, and rationale documentation.",
      concept: "Creating intentional visual narratives across multi-channel campaign touchpoints. Blending aesthetic precision with strategic brand communication.",
      challenge: "Translating client objectives into distinctive visual assets, poster executions, and dynamic video reels.",
      finalExecution: "39 Visual Assets & 3 Campaign Video Reels (.mp4)",
      rationale: "Strategic visual storyboarding, color theory, and multi-channel campaign design rationale.",
      results: [
        "Client: RMIT Art Direction Studio",
        "Final Execution: 39 Visual Assets & 3 Campaign Video Reels (.mp4)",
        "Rationale: Strategic visual storyboarding & color theory"
      ],
      tags: ["ArtDirection", "VisualIdentity", "DesignRationale", "CampaignExecutions", "RMITStudio"],
      pdfUrl: "/uni_projects/Art Direction (tên clients + final execution + rationale)/Assigment 2- Art Di- HLPD-S3957038.pdf",
      featured: true,
      projectType: "business"
    },
    {
      id: "uni-02",
      title: "ICP (Integrated Communication Project)",
      category: "Campaign Strategy",
      client: "CAPITOL (Capitol Melbourne)",
      year: "2025",
      grade: "Client Project Completion",
      coverImage: "/uni_projects/ICP (tên clients + final executions +pdf link)/ICP Final Presentation - GROUP 5 CAPITOL_CHRIS_S FRIDAY CLASS/1.png",
      galleryImages: [
        "/uni_projects/ICP (tên clients + final executions +pdf link)/ICP Final Presentation - GROUP 5 CAPITOL_CHRIS_S FRIDAY CLASS/1.png",
        "/uni_projects/ICP (tên clients + final executions +pdf link)/ICP Final Presentation - GROUP 5 CAPITOL_CHRIS_S FRIDAY CLASS/2.png",
        "/uni_projects/ICP (tên clients + final executions +pdf link)/ICP Final Presentation - GROUP 5 CAPITOL_CHRIS_S FRIDAY CLASS/4.png",
        "/uni_projects/ICP (tên clients + final executions +pdf link)/ICP Final Presentation - GROUP 5 CAPITOL_CHRIS_S FRIDAY CLASS/6.png",
        "/uni_projects/ICP (tên clients + final executions +pdf link)/ICP Final Presentation - GROUP 5 CAPITOL_CHRIS_S FRIDAY CLASS/7.png",
        "/uni_projects/ICP (tên clients + final executions +pdf link)/ICP Final Presentation - GROUP 5 CAPITOL_CHRIS_S FRIDAY CLASS/8.png",
        "/uni_projects/ICP (tên clients + final executions +pdf link)/ICP Final Presentation - GROUP 5 CAPITOL_CHRIS_S FRIDAY CLASS/9.png",
        "/uni_projects/ICP (tên clients + final executions +pdf link)/ICP Final Presentation - GROUP 5 CAPITOL_CHRIS_S FRIDAY CLASS/10.png",
        "/uni_projects/ICP (tên clients + final executions +pdf link)/ICP Final Presentation - GROUP 5 CAPITOL_CHRIS_S FRIDAY CLASS/11.png",
        "/uni_projects/ICP (tên clients + final executions +pdf link)/ICP Final Presentation - GROUP 5 CAPITOL_CHRIS_S FRIDAY CLASS/12.png",
        "/uni_projects/ICP (tên clients + final executions +pdf link)/ICP Final Presentation - GROUP 5 CAPITOL_CHRIS_S FRIDAY CLASS/14.png",
        "/uni_projects/ICP (tên clients + final executions +pdf link)/ICP Final Presentation - GROUP 5 CAPITOL_CHRIS_S FRIDAY CLASS/16.png",
        "/uni_projects/ICP (tên clients + final executions +pdf link)/ICP Final Presentation - GROUP 5 CAPITOL_CHRIS_S FRIDAY CLASS/18.png"
      ],
      badgeColor: "tiffany",
      summary: "Integrated Communication Project (ICP) for client CAPITOL, delivering audience research, student journey mapping, and final execution presentation decks.",
      concept: "Positioning CAPITOL as a premier cultural hub through targeted digital touchpoints, experiential venue activations, and unified brand messaging.",
      challenge: "Synthesizing complex audience insights into actionable media channels and presenting a cohesive client completion package.",
      finalExecution: "19-Slide Client Presentation Deck & Experiential Activation Strategy",
      results: [
        "Client: CAPITOL (Capitol Melbourne)",
        "Final Execution: 19-Slide Presentation Deck & Activation Strategy",
        "PDF Link: Annotated Client Completion Document"
      ],
      tags: ["ICP", "CapitolClient", "IntegratedCampaign", "MediaStrategy", "RMITComm"],
      pdfUrl: "/uni_projects/ICP (tên clients + final executions +pdf link)/annotated-A3_ICP_COMM2343_GROUP_205_20CAPITOL__20Client_20Project_20Completion.pdf",
      featured: true,
      projectType: "business"
    },
    {
      id: "uni-03",
      title: "Internship & Comm",
      category: "Strategic Communication",
      client: "RMIT Library",
      year: "2026",
      grade: "87% HD Score (High Distinction)",
      coverImage: "/images/quick_brief01/image1.avif",
      galleryImages: [
        "/images/quick_brief01/image1.avif"
      ],
      badgeColor: "green",
      summary: "Business Communication Plan for the Transnational Student Experience Project at RMIT Library, awarded an 87% High Distinction (HD) grade.",
      concept: "Audience-centered communication strategy connecting diverse student personas with RMIT Library resources through digital signage, QR codes, and social campaigns.",
      challenge: "Addressing library communication barriers through field observations, student interviews, and actionable communication strategies.",
      keyInsights: "10+ Guerrilla Interviews & Communication Audit for Transnational Students",
      results: [
        "Grade: 87% HD Score (High Distinction)",
        "Key Insights: 10+ Guerrilla Interviews & Student Journey Audit",
        "Presentation PDF: RMIT Library Business Communication Plan"
      ],
      tags: ["RMITLibrary", "BusinessCommPlan", "HDScore87", "StudentInsights", "GuerrillaResearch"],
      pdfUrl: "/uni_projects/Internship (key insights + presentation pdf + grade)/RMIT Library Business Communication Plan.pdf",
      featured: true,
      projectType: "business"
    },
    {
      id: "uni-04",
      title: "Professional Communication Studio",
      category: "Advertising Studio",
      client: "RMIT Comm Studio (Group GP4)",
      year: "2025",
      grade: "80% HD Score (High Distinction)",
      coverImage: "/uni_projects/Professional Communication Studio (tên clients + link PDF + điểm số)/80_ - HD score.png",
      galleryImages: [
        "/uni_projects/Professional Communication Studio (tên clients + link PDF + điểm số)/80_ - HD score.png"
      ],
      badgeColor: "orange",
      summary: "Major advertising studio submission achieving an 80% High Distinction (HD) score, covering client briefs, market research, positioning, and campaign rollout.",
      concept: "High-impact advertising studio strategy translating brand value into engaging visual and text narratives.",
      challenge: "Developing a complete major campaign submission deck under studio agency conditions.",
      results: [
        "Client: RMIT Professional Communication Studio (GP4)",
        "Grade: 80% HD Score (High Distinction)",
        "PDF Link: Major Project Submission GP4 Document"
      ],
      tags: ["CommStudio", "MajorProject", "HDScore80", "AdvertisingPitch", "RMITStudio"],
      pdfUrl: "/uni_projects/Professional Communication Studio (tên clients + link PDF + điểm số)/Major_Project_Submission_GP4.pdf",
      featured: true,
      projectType: "business"
    },
    {
      id: "uni-05",
      title: "TV & Screen Culture",
      category: "Screen Culture & Media",
      client: "RMIT Media & Film Studio",
      showName: "Married At First Sight (MAFS)",
      year: "2025",
      grade: "91% HD & 80% HD Scores (High Distinction)",
      coverImage: "/uni_projects/TV and Screen Culture (Tên show +link pdf + điểm số)/91_- HD score.png",
      galleryImages: [
        "/uni_projects/TV and Screen Culture (Tên show +link pdf + điểm số)/91_- HD score.png",
        "/uni_projects/TV and Screen Culture (Tên show +link pdf + điểm số)/80_ - HD score.png"
      ],
      badgeColor: "pink",
      summary: "Critical analysis of screen culture and reality TV storytelling focusing on 'Married At First Sight' (MAFS), earning top 91% HD and 80% HD distinction scores.",
      concept: "Dissecting narrative structure, producer intervention, and psychological engagement behind popular reality TV format 'Married At First Sight'.",
      challenge: "Evaluating screen culture tropes and framing academic media theory into accessible critical analysis.",
      results: [
        "Show Name: Married At First Sight (MAFS)",
        "Grade: 91% HD & 80% HD Scores (High Distinction)",
        "PDF Link: TV & Screen Cultures Essay & Presentation"
      ],
      tags: ["TVScreenCulture", "MAFS", "HDScore91", "MediaAnalysis", "RealityTV"],
      pdfUrl: "/uni_projects/TV and Screen Culture (Tên show +link pdf + điểm số)/TV & Screen Cultures.pdf",
      featured: true,
      projectType: "business"
    }
  ],
  startups: [
    {
      id: "startup-1",
      name: "CHILL & CHIC STUDIO",
      tagline: "A Boutique Visual Storytelling Agency for Next-Gen Fashion Brands",
      role: "Co-Founder & Creative Director",
      period: "2024 — PRESENT",
      coverImage: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1000&auto=format&fit=crop",
      moodboardImages: [
        "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1000&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1000&auto=format&fit=crop"
      ],
      badgeColor: "pink",
      description: "Chill & Chic Studio is a boutique creative agency specializing in aesthetic fashion campaigns, RedNote/Xiaohongshu growth, and high-conversion video reels for emerging fashion designers.",
      highlights: [
        "Partnered with 8+ independent Asian fashion brands within the first year.",
        "Delivered full end-to-end creative direction: concept, model casting, photography, video editing, and launch strategy.",
        "Built a network of 50+ Gen-Z content creators and fashion stylists."
      ],
      websiteUrl: "https://chillandchic-studio.example.com"
    },
    {
      id: "startup-2",
      name: "PASTEL THREADS",
      tagline: "Sustainable Y2K Upcycled Accessories & Vintage Curation",
      role: "Founder & Designer",
      period: "2023 — 2024",
      coverImage: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=1000&auto=format&fit=crop",
      moodboardImages: [
        "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=1000&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1000&auto=format&fit=crop"
      ],
      badgeColor: "tiffany",
      description: "An eco-conscious passion initiative transforming deadstock denim and vintage fabrics into cute, Y2K plush bags and hair ribbons.",
      highlights: [
        "100% hand-crafted upcycled fashion accessories.",
        "Organized 3 successful offline pop-up flea markets in Ho Chi Minh City & Hanoi.",
        "Gained featured press coverage for young sustainable fashion innovators."
      ],
      websiteUrl: "https://pastelthreads.example.com"
    }
  ],
  contact: {
    heading: "and that's a wrap.",
    noteTitle: "Let's create something magical together ✨",
    noteBody: "Thank you so much for taking the time to look through my portfolio! I'm always excited to collaborate on fashion campaigns, creative direction, photo/video shoots, and brand strategy. Drop me a line below or reach out via socials!",
    email: "stacey.wang.creative@gmail.com",
    location: "Ho Chi Minh City • Open for Worldwide Remote & Travel",
    socials: [
      { platform: "Instagram", handle: "@stacey_fashionvibes", url: "#", icon: "Instagram" },
      { platform: "RedNote / Xiaohongshu", handle: "@stacey_creative", url: "#", icon: "Sparkles" },
      { platform: "TikTok", handle: "@stacey.vibing", url: "#", icon: "Video" },
      { platform: "LinkedIn", handle: "stacey-wang-advertising", url: "#", icon: "Linkedin" }
    ]
  }
};
