export let CONTACT = {
  name: "Kiran Rajesh Nagane",
  role: "Art Director & Video Editor",
  location: "Mumbai, India",
  email: "kirannagane1220@gmail.com",
  phone: "+91 73858 40053",
  phoneHref: "+917385840053",
  drive:
    "https://drive.google.com/drive/folders/1WGxLpFbcj2HOpri0yDt8Cg0EnciB6KGx",
  linkedin: "https://www.linkedin.com/in/kirannagane/",
  resume: "/kiran-nagane-resume.pdf",
  portrait: "/images/profile.jpeg",
};

export let SITE_COPY = {
  heroFirstName: "Kiran",
  heroLastName: "Nagane",
  heroIntroduction: "I lead the visual direction of campaigns and edit videos for digital, social, and outdoor formats.",
  aboutHeadingStart: "Design that",
  aboutHeadingAccent: "speaks before",
  aboutHeadingEnd: "it sells.",
  aboutIntroduction: "I’m a Mumbai-based art director and video editor with over five years of experience.",
  aboutCompany: "The Brand Sigma (Podhigai Media Group)",
  aboutCompanyDetail: "I led creative direction and worked with design and video teams to bring campaigns into production.",
  aboutDetails: "My work spans outdoor advertising, print, digital campaigns and video. I also bring experience in photography and product imagery.",
  servicesIntroduction: "Art direction, video editing and motion graphics, outdoor and print design, and social content.",
  contactAvailability: "I’m open to full-time art direction and video editing roles.",
};

export interface WorkItem {
  id: number;
  title: string;
  tag: string;
  src: string;
  video?: string;
  preview?: string;
  aspectRatio?: string;
  fit?: "contain" | "cover";
}

export let WORK_GALLERIES = {
  "Videos": [
    {
      "id": 100,
      "title": "Metro branding overview",
      "tag": "Video editing",
      "src": "/media/video-edits/01.jpg",
      "video": "/media/video-edits/01.mp4",
      "preview": "/media/video-edits/01-preview.mp4",
      "aspectRatio": "1920 / 1080"
    },
    {
      "id": 101,
      "title": "Phishing awareness spot",
      "tag": "Video editing",
      "src": "/media/video-edits/phishing-awareness-spot-mxvjjky0-1.jpg",
      "video": "/media/video-edits/phishing-awareness-spot-mxvjjky0-1.mp4",
      "preview": "/media/video-edits/phishing-awareness-spot-mxvjjky0-1-preview.mp4",
      "aspectRatio": "720 / 1080"
    },
    {
      "id": 102,
      "title": "GM — Magnum Performance",
      "tag": "Video editing",
      "src": "/media/video-edits/02.jpg",
      "video": "/media/video-edits/02.mp4",
      "preview": "/media/video-edits/02-preview.mp4",
      "aspectRatio": "1920 / 1080"
    },
    {
      "id": 103,
      "title": "Fitness promo",
      "tag": "Video editing",
      "src": "/media/video-edits/03.jpg",
      "video": "/media/video-edits/03.mp4",
      "preview": "/media/video-edits/03-preview.mp4",
      "aspectRatio": "1080 / 1080"
    },
    {
      "id": 104,
      "title": "Presenter reel",
      "tag": "Video editing",
      "src": "/media/video-edits/04.jpg",
      "video": "/media/video-edits/04.mp4",
      "preview": "/media/video-edits/04-preview.mp4",
      "aspectRatio": "1080 / 1920"
    },
    {
      "id": 105,
      "title": "Helmet product reel",
      "tag": "Video editing",
      "src": "/media/video-edits/05.jpg",
      "video": "/media/video-edits/05.mp4",
      "preview": "/media/video-edits/05-preview.mp4",
      "aspectRatio": "1080 / 1920"
    },
    {
      "id": 106,
      "title": "GM brand film",
      "tag": "Video editing",
      "src": "/media/video-edits/06.jpg",
      "video": "/media/video-edits/06.mp4",
      "preview": "/media/video-edits/06-preview.mp4",
      "aspectRatio": "1920 / 1080"
    },
    {
      "id": 107,
      "title": "Metro branding showcase",
      "tag": "Video editing",
      "src": "/media/video-edits/07.jpg",
      "video": "/media/video-edits/07.mp4",
      "preview": "/media/video-edits/07-preview.mp4",
      "aspectRatio": "1920 / 1080"
    },
    {
      "id": 108,
      "title": "Transit campaign film",
      "tag": "Video editing",
      "src": "/media/video-edits/08.jpg",
      "video": "/media/video-edits/08.mp4",
      "preview": "/media/video-edits/08-preview.mp4",
      "aspectRatio": "1920 / 1080"
    },
    {
      "id": 109,
      "title": "Colour and light montage",
      "tag": "Video editing",
      "src": "/media/video-edits/09.jpg",
      "video": "/media/video-edits/09.mp4",
      "preview": "/media/video-edits/09-preview.mp4",
      "aspectRatio": "1920 / 1080"
    },
    {
      "id": 110,
      "title": "Sports campaign edit",
      "tag": "Video editing",
      "src": "/media/video-edits/10.jpg",
      "video": "/media/video-edits/10.mp4",
      "preview": "/media/video-edits/10-preview.mp4",
      "aspectRatio": "1920 / 1080"
    },
    {
      "id": 111,
      "title": "Talking-head reel",
      "tag": "Video editing",
      "src": "/media/video-edits/11.jpg",
      "video": "/media/video-edits/11.mp4",
      "preview": "/media/video-edits/11-preview.mp4",
      "aspectRatio": "1080 / 1920"
    },
    {
      "id": 112,
      "title": "Healthy eating spot",
      "tag": "Video editing",
      "src": "/media/video-edits/12.jpg",
      "video": "/media/video-edits/12.mp4",
      "preview": "/media/video-edits/12-preview.mp4",
      "aspectRatio": "1920 / 1080"
    },
    {
      "id": 113,
      "title": "Podhigai event highlights",
      "tag": "Video editing",
      "src": "/media/video-edits/13.jpg",
      "video": "/media/video-edits/13.mp4",
      "preview": "/media/video-edits/13-preview.mp4",
      "aspectRatio": "1920 / 1080"
    },
    {
      "id": 114,
      "title": "Suvidha campaign edit",
      "tag": "Video editing",
      "src": "/media/video-edits/14.jpg",
      "video": "/media/video-edits/14.mp4",
      "preview": "/media/video-edits/14-preview.mp4",
      "aspectRatio": "1920 / 1080"
    },
    {
      "id": 115,
      "title": "Festival event film",
      "tag": "Video editing",
      "src": "/media/video-edits/15.jpg",
      "video": "/media/video-edits/15.mp4",
      "preview": "/media/video-edits/15-preview.mp4",
      "aspectRatio": "1920 / 1080"
    },
    {
      "id": 116,
      "title": "Education brand film",
      "tag": "Video editing",
      "src": "/media/video-edits/16.jpg",
      "video": "/media/video-edits/16.mp4",
      "preview": "/media/video-edits/16-preview.mp4",
      "aspectRatio": "1520 / 760"
    }
  ],
  "Motion": [
    {
      "id": 200,
      "title": "Podhigai — Eat Well",
      "tag": "Motion graphics",
      "src": "/media/motion-graphics/01.jpg",
      "video": "/media/motion-graphics/01.mp4",
      "preview": "/media/motion-graphics/01-preview.mp4",
      "aspectRatio": "900 / 1500"
    },
    {
      "id": 201,
      "title": "Geometric transitions",
      "tag": "Motion graphics",
      "src": "/media/motion-graphics/02.jpg",
      "video": "/media/motion-graphics/02.mp4",
      "preview": "/media/motion-graphics/02-preview.mp4",
      "aspectRatio": "1080 / 1920"
    },
    {
      "id": 202,
      "title": "Character walk cycle",
      "tag": "Motion graphics",
      "src": "/media/motion-graphics/03.jpg",
      "video": "/media/motion-graphics/03.mp4",
      "preview": "/media/motion-graphics/03-preview.mp4",
      "aspectRatio": "1920 / 1080"
    },
    {
      "id": 203,
      "title": "Motion typography",
      "tag": "Motion graphics",
      "src": "/media/motion-graphics/04.jpg",
      "video": "/media/motion-graphics/04.mp4",
      "preview": "/media/motion-graphics/04-preview.mp4",
      "aspectRatio": "1280 / 800"
    },
    {
      "id": 204,
      "title": "ONTV digital outdoor promo",
      "tag": "Motion graphics",
      "src": "/media/motion-graphics/05.jpg",
      "video": "/media/motion-graphics/05.mp4",
      "preview": "/media/motion-graphics/05-preview.mp4",
      "aspectRatio": "720 / 1280"
    },
    {
      "id": 205,
      "title": "ONTV business promo",
      "tag": "Motion graphics",
      "src": "/media/motion-graphics/06.jpg",
      "video": "/media/motion-graphics/06.mp4",
      "preview": "/media/motion-graphics/06-preview.mp4",
      "aspectRatio": "720 / 1280"
    },
    {
      "id": 206,
      "title": "ONTV animated type",
      "tag": "Motion graphics",
      "src": "/media/motion-graphics/07.jpg",
      "video": "/media/motion-graphics/07.mp4",
      "preview": "/media/motion-graphics/07-preview.mp4",
      "aspectRatio": "360 / 640"
    },
    {
      "id": 207,
      "title": "Skincare product animation",
      "tag": "Motion graphics",
      "src": "/media/motion-graphics/08.jpg",
      "video": "/media/motion-graphics/08.mp4",
      "preview": "/media/motion-graphics/08-preview.mp4",
      "aspectRatio": "1920 / 1080"
    },
    {
      "id": 208,
      "title": "Podhigai social motion",
      "tag": "Motion graphics",
      "src": "/media/motion-graphics/09.jpg",
      "video": "/media/motion-graphics/09.mp4",
      "preview": "/media/motion-graphics/09-preview.mp4",
      "aspectRatio": "900 / 1500"
    },
    {
      "id": 209,
      "title": "Taxi animation",
      "tag": "Motion graphics",
      "src": "/media/motion-graphics/10.jpg",
      "video": "/media/motion-graphics/10.mp4",
      "preview": "/media/motion-graphics/10-preview.mp4",
      "aspectRatio": "1920 / 1080"
    },
    {
      "id": 210,
      "title": "Maggi on Ahmedabad Metro",
      "tag": "Motion graphics",
      "src": "/media/motion-graphics/11.jpg",
      "video": "/media/motion-graphics/11.mp4",
      "preview": "/media/motion-graphics/11-preview.mp4",
      "aspectRatio": "1920 / 1080"
    },
    {
      "id": 211,
      "title": "Basketball animation",
      "tag": "Motion graphics",
      "src": "/media/motion-graphics/12.jpg",
      "video": "/media/motion-graphics/12.mp4",
      "preview": "/media/motion-graphics/12-preview.mp4",
      "aspectRatio": "1920 / 1080"
    },
    {
      "id": 212,
      "title": "ONTV motion promo",
      "tag": "Motion graphics",
      "src": "/media/motion-graphics/13.jpg",
      "video": "/media/motion-graphics/13.mp4",
      "preview": "/media/motion-graphics/13-preview.mp4",
      "aspectRatio": "1920 / 1080"
    },
    {
      "id": 213,
      "title": "Airplane illustration animation",
      "tag": "Motion graphics",
      "src": "/media/motion-graphics/14.jpg",
      "video": "/media/motion-graphics/14.mp4",
      "preview": "/media/motion-graphics/14-preview.mp4",
      "aspectRatio": "1920 / 1080"
    },
    {
      "id": 214,
      "title": "Delivery truck animation",
      "tag": "Motion graphics",
      "src": "/media/motion-graphics/15.jpg",
      "video": "/media/motion-graphics/15.mp4",
      "preview": "/media/motion-graphics/15-preview.mp4",
      "aspectRatio": "1920 / 1080"
    },
    {
      "id": 215,
      "title": "ONTV creative reel",
      "tag": "Motion graphics",
      "src": "/media/motion-graphics/16.jpg",
      "video": "/media/motion-graphics/16.mp4",
      "preview": "/media/motion-graphics/16-preview.mp4",
      "aspectRatio": "1080 / 1920"
    },
    {
      "id": 216,
      "title": "Himalaya — Turmeric",
      "tag": "Motion graphics",
      "src": "/media/motion-graphics/17.jpg",
      "video": "/media/motion-graphics/17.mp4",
      "preview": "/media/motion-graphics/17-preview.mp4",
      "aspectRatio": "15 / 2"
    },
    {
      "id": 217,
      "title": "Himalaya — Stadium animation",
      "tag": "Motion graphics",
      "src": "/media/motion-graphics/18.jpg",
      "video": "/media/motion-graphics/18.mp4",
      "preview": "/media/motion-graphics/18-preview.mp4",
      "aspectRatio": "1 / 2"
    },
    {
      "id": 26,
      "title": "TVS iQube",
      "tag": "Colour-changing billboard",
      "src": "/media/billboard.jpg",
      "video": "/media/billboard.mp4"
    },
    {
      "id": 27,
      "title": "Farmley",
      "tag": "Digital billboard",
      "src": "/media/led.jpg",
      "video": "/media/led.mp4"
    },
    {
      "id": 28,
      "title": "Farmley",
      "tag": "Animated campaign variant",
      "src": "/media/farmley.jpg",
      "video": "/media/farmley.mp4"
    }
  ],
  "Graphics": [
    {
      "id": 1,
      "title": "McLaren — Automotive Key Visual",
      "tag": "Photo manipulation · Key visual",
      "src": "/images/portfolio/mclaren.jpg",
      "aspectRatio": "2048 / 1293"
    },
    {
      "id": 2,
      "title": "TEDx — Event Creative",
      "tag": "Event branding · Poster",
      "src": "/images/portfolio/tedx.jpg",
      "aspectRatio": "2000 / 2000"
    },
    {
      "id": 3,
      "title": "Headphones — Product Ad",
      "tag": "Product ad · Retouch",
      "src": "/images/portfolio/headphones-ad.jpg",
      "aspectRatio": "1080 / 1080"
    },
    {
      "id": 4,
      "title": "Car Rental — Social Creative",
      "tag": "Instagram creative · Automotive",
      "src": "/images/portfolio/car-rental.png",
      "aspectRatio": "1080 / 1080"
    },
    {
      "id": 5,
      "title": "Organic Food — Ad Creative",
      "tag": "FMCG · Ad design",
      "src": "/images/portfolio/organic-food.jpg",
      "aspectRatio": "1080 / 1080"
    },
    {
      "id": 6,
      "title": "Skin Alive — Skincare Ad",
      "tag": "Beauty · Product ad",
      "src": "/images/portfolio/skin-alive.jpg",
      "aspectRatio": "1080 / 1080"
    },
    {
      "id": 7,
      "title": "Covid Test — Awareness Campaign",
      "tag": "Healthcare · Campaign",
      "src": "/images/portfolio/covid-test.jpg",
      "aspectRatio": "1080 / 1080"
    },
    {
      "id": 8,
      "title": "Trending 310 — Poster",
      "tag": "Poster design · Typography",
      "src": "/images/portfolio/trending-310.jpg",
      "aspectRatio": "2000 / 2000"
    },
    {
      "id": 9,
      "title": "Model — Editorial Poster",
      "tag": "Editorial · Retouch",
      "src": "/images/portfolio/modal1.jpg",
      "aspectRatio": "3410 / 5115"
    },
    {
      "id": 10,
      "title": "Sanket Patil — Print Creative",
      "tag": "Political print · Flex design",
      "src": "/images/portfolio/sanket-patil.jpg",
      "aspectRatio": "2000 / 2000"
    },
    {
      "id": 11,
      "title": "N. Ghanshyam — Print Creative",
      "tag": "Print design · Campaign",
      "src": "/images/portfolio/nghanshyam.jpg",
      "aspectRatio": "2000 / 2000"
    },
    {
      "id": 12,
      "title": "For Streed — Street Poster",
      "tag": "Street poster · Illustration",
      "src": "/images/portfolio/for-streed.jpg",
      "aspectRatio": "2000 / 2500"
    },
    {
      "id": 13,
      "title": "Basket — Poster Design",
      "tag": "Poster · Sports",
      "src": "/images/portfolio/basket.jpg",
      "aspectRatio": "2000 / 2500"
    },
    {
      "id": 14,
      "title": "PS Designe — Photo Manipulation",
      "tag": "Composite · Practice",
      "src": "/images/portfolio/ps-designe.jpg",
      "aspectRatio": "1080 / 1080"
    },
    {
      "id": 15,
      "title": "Magic Hand Studio — Identity",
      "tag": "Logo · Brand identity",
      "src": "/images/portfolio/magic-hand-studio.jpg",
      "aspectRatio": "1080 / 1080"
    },
    {
      "id": 22,
      "title": "Lotus Herbals",
      "tag": "Bus shelter concept",
      "src": "/media/lotus.jpg",
      "aspectRatio": "2310 / 1080"
    },
    {
      "id": 23,
      "title": "Himalaya",
      "tag": "Bus shelter cutout concept",
      "src": "/media/bus-shelter.jpg",
      "aspectRatio": "3446 / 1504"
    },
    {
      "id": 24,
      "title": "Dettol",
      "tag": "Transit branding",
      "src": "/media/bus-branding.jpg",
      "aspectRatio": "3200 / 1800"
    }
  ]
} satisfies Record<string, WorkItem[]>;

export type WorkCategory = keyof typeof WORK_GALLERIES;
export const WORK_FILTERS = Object.keys(WORK_GALLERIES) as WorkCategory[];

export let SERVICES = [
  {
    title: "Art Direction & Campaign Design",
    desc: "Develop campaign concepts and visual direction, then guide design and video teams through production.",
    deliverables: ["Creative direction", "Campaign concepts", "Key visuals", "Brand storytelling"],
  },
  {
    title: "Video Editing & Motion Graphics",
    desc: "Edit short-form video and build motion pieces for outdoor advertising, social channels and campaign presentations.",
    deliverables: ["Digital outdoor", "Short-form video", "Promos", "After Effects"],
  },
  {
    title: "Outdoor, Transit & Print",
    desc: "Adapt campaign artwork for large-format billboards, bus shelters, transit placements and printed material.",
    deliverables: ["Billboards", "Transit graphics", "Bus shelters", "Print artwork"],
  },
  {
    title: "Graphic Design & Social Content",
    desc: "Create brand and campaign graphics for social channels, digital advertising and print.",
    deliverables: ["Social creatives", "Advertising layouts", "Logo design", "Poster design"],
  },
];

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  place: string;
  points: string[];
  ig?: string;
}

export let EXPERIENCE: ExperienceItem[] = [
  {
    period: "Nov 2024 — Present",
    role: "Art Director",
    company: "The Brand Sigma",
    place: "Mumbai, India",
    ig: "https://www.instagram.com/thebrandsigma/",
    points: [
      "Led creative direction and brand storytelling across advertising campaigns",
      "Managed a multidisciplinary design and video team",
      "Developed campaign work from concept through production across outdoor, print, digital and film",
    ],
  },
  {
    period: "Apr 2023 — Oct 2024",
    role: "Graphic Designer & Video Editor",
    company: "Digitec Engineers & Computech Pvt. Ltd.",
    place: "Nashik, India",
    ig: "https://www.instagram.com/ontvtransitmedia",
    points: [
      "Led a team producing graphics, edited videos, photography and reels",
      "Coordinated production with sales and marketing and managed parallel projects",
      "Used Photoshop, Illustrator, Premiere Pro and After Effects in production",
    ],
  },
  {
    period: "Apr 2022 — Apr 2023",
    role: "Graphic Designer & Video Editor",
    company: "Volume Zero",
    place: "Nashik, India",
    ig: "https://www.instagram.com/volume_zero",
    points: [
      "Created visual content, edited video, photographed subjects and produced reels",
      "Coordinated production across concurrent projects",
    ],
  },
  {
    period: "Jun 2021 — Mar 2022",
    role: "Graphic Designer",
    company: "Practical Lights",
    place: "Nashik, India",
    points: [
      "Graphic design, video editing and photography for a lighting manufacturing brand",
      "Created product imagery for catalogue and marketplace use",
    ],
  },
  {
    period: "Jan 2021 — Jun 2021",
    role: "Graphic Designer & Digital Marketer",
    company: "Seeds IVF Center",
    place: "Nashik, India",
    ig: "https://www.instagram.com/dr_umesh_marathe",
    points: [
      "Design, video, photography, photo editing and digital marketing for a healthcare brand",
    ],
  },
  {
    period: "Jan 2019 — Jan 2021",
    role: "Backend Executive",
    company: "Astute Corporate Services",
    place: "Nashik, India",
    points: [
      "Supported digital marketing, back-office operations and phone enquiries",
    ],
  },
];

export let EDUCATION = [
  { period: "2018 — 2022", title: "PDP in 3D Animation", org: "Zee Institute of Creative Arts (ZICA), Nashik" },
  { period: "2019 — 2022", title: "Bachelor of Commerce", org: "Yashwantrao Chavan Open University, Nashik" },
  { period: "2017 — 2018", title: "Higher Secondary Certificate", org: "S. N. J. B. Science College, Chandwad" },
  { period: "2015 — 2016", title: "Secondary School Certificate", org: "A. B. Boys Highschool, Chalisgaon" },
];

export let TOOLS = ["Adobe Photoshop", "Adobe Illustrator", "Adobe Premiere Pro", "Adobe After Effects", "Canva"];


export function getPortfolioContent() {
  return { CONTACT, SITE_COPY, WORK_GALLERIES, EXPERIENCE, SERVICES, EDUCATION, TOOLS };
}

export function applyPortfolioContent(content: ReturnType<typeof getPortfolioContent>) {
  ({ CONTACT, SITE_COPY, WORK_GALLERIES, EXPERIENCE, SERVICES, EDUCATION, TOOLS } = content);
}
