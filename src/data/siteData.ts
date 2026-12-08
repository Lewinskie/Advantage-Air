export interface Job {
  id: string;

  title: string;

  department: string;

  location: string;

  type: string;

  closing: string;

  description: string;

  requirements: string[];

  accountabilities?: string[];

  authorities?: string[];

  responsibilities?: string[];
}

// Add gallery photos here; place local image files in public/images first.

export interface GalleryPhoto {
  id: string;

  url: string;

  caption: string;

  category: string;
}

export const DEFAULT_JOBS: Job[] = [
  {
    id: "6",

    title: "Head of Safety",

    department: "Safety",

    location: "Wilson Airport, Nairobi, Kenya",

    type: "Full-Time",

    closing: "2026-12-31",

    description:
      "Lead the development, coordination, and maintenance of the Safety Management System (SMS) and Emergency Response Plan. Provide safety expertise across operating departments and support the company in achieving its safety objectives.",

    requirements: [],

    accountabilities: [
      "Develop, implement, and maintain the SMS and Emergency Response Plan on behalf of the Accountable Manager.",

      "Coordinate company safety activities to meet KCAA regulations, company policies, and industry requirements.",

      "Monitor day-to-day compliance with KCAA regulations, company procedures, and applicable customer airline requirements.",

      "Ensure operations comply with Air Operator Certificate (AOC) conditions and restrictions, and applicable operating standards.",

      "Account to the Accountable Manager for the performance, development, coordination, and maintenance of the SMS.",
    ],

    authorities: [
      "Make decisions about risk tolerability, including when a safety risk is unacceptable or tolerable.",

      "Investigate incidents with significant flight-safety or occupational-safety implications and report findings to senior management as needed.",
    ],

    responsibilities: [
      "Define SMS policies and objectives, communicate the importance of the SMS, and facilitate its implementation across the company.",

      "Deliver safety services to departments, foster a positive safety culture, and promote awareness of safety requirements.",

      "Develop safety targets and measures, and review safety data to assess the company's safety status.",

      "Provide leadership during initial SMS implementation and advise senior management on safety matters.",

      "Provide safety-management support and consultation to all departments.",

      "Develop and maintain SMS guidance materials and requirements, and conduct day-to-day SMS activities.",

      "Operate the voluntary employee reporting system.",

      "Approve safety risk-management documents as delegated and accept risk within delegated authority.",
    ],
  },

  {
    id: "7",

    title: "Safety Officer",

    department: "Safety",

    location: "Wilson Airport, Nairobi, Kenya",

    type: "Full-Time",

    closing: "2026-12-21",

    description:
      "Support the Head of Safety and operating departments in implementing, coordinating, and continually improving the company's Safety Management System and safety programs.",

    requirements: [],

    accountabilities: [
      "Assist the Head of Safety with the performance, coordination, and maintenance of the SMS.",

      "Promote a healthy and safe working environment in line with company standards, industry practice, and regulatory requirements.",
    ],

    authorities: [
      "Liaise with authorities and other safety agencies on behalf of the Head of Safety, as directed.",
    ],

    responsibilities: [
      "Support full implementation of the SMS program across all departments.",

      "Continuously improve hazard identification, safety risk-assessment processes, and the organizational SMS.",

      "Implement and maintain an effective Emergency Response Plan.",

      "Establish and maintain risk-based tools and techniques, and conduct operational risk assessments to strengthen programs, processes, and controls.",

      "Plan and execute the safety audit program.",
    ],
  },
];

export const DEFAULT_PHOTOS: GalleryPhoto[] = [
  {
    id: "1",

    url: "/images/WhatsApp-Image-2022-01-19-at-11.54.28-10.jpeg",

    caption: "Cargo loading operations at Juba",

    category: "Cargo Ops",
  },

  {
    id: "2",

    url: "/images/WhatsApp-Image-2022-01-19-at-17.49.09-1.jpeg",

    caption: "Ground crew aircraft push-back, Nairobi hub",

    category: "Charter Ops",
  },

  {
    id: "3",

    url: "/images/WhatsApp-Image-2022-01-19-at-11.54.28-12.jpeg",

    caption: "Cargo loading operations at Mogadishu",

    category: "Cargo Ops",
  },

  {
    id: "4",

    url: "/images/WhatsApp-Image-2022-01-19-at-11.54.28-9.jpeg",

    caption: "Fokker 50 freighter on tarmac, Nairobi hub",

    category: "Fleet",
  },

  {
    id: "5",

    url: "/images/WhatsApp-Image-2022-01-18-at-14.02.10-3.jpeg",

    caption: "Fokker 50 Freighter on tarmac, Nairobi hub",

    category: "Fleet",
  },

  {
    id: "6",

    url: "https://images.unsplash.com/photo-1775486576760-4018f7eec970?w=800&h=600&fit=crop&auto=format",

    caption: "Maintenance inspection, Part 145 facility",

    category: "Maintenance",
  },

  {
    id: "7",

    url: "/images/5Y-DDI-Humanitarian-work-Deeq-Raashin-Dhuusamareeb-170222-0.jpg",

    caption: "Humanitarian relief flight, Dhuusamareeb, Somalia",

    category: "Humanitarian Ops",
  },

  {
    id: "8",

    url: "/images/5Y-DDI-4.jpg",

    caption: "Humanitarian relief flight, Mogadishu, Somalia",

    category: "Humanitarian Ops",
  },
];

export const GALLERY_CATEGORIES = [
  "All",

  "Cargo Ops",

  "Medical Evacuation",

  "Fleet",

  "Maintenance",

  "Charter Ops",

  "Humanitarian Ops",
];

export const NAV_ITEMS = [
  { label: "About", href: "#about" },

  { label: "Fleet", href: "#fleet" },

  { label: "Services", href: "#services" },

  { label: "Operations", href: "#gallery" },

  { label: "Careers", href: "#careers" },

  { label: "Contact", href: "#contact" },
];

export const STATS = [
  { value: "28", label: "Years of Operation", suffix: "+" },

  { value: "4800", label: "Flights Completed", suffix: "" },

  { value: "120", label: "Destinations Served", suffix: "+" },

  { value: "99.4", label: "On-Time Performance", suffix: "%" },
];

export const FLEET = [
  {
    name: "Fokker 50 Freighter",

    category: "Fokker 50 Charter",

    capacity: "189 PAX / 20T cargo",

    range: "5,765 km",

    img: "/images/2-1.jpg",

    alt: "Fokker 50 on tarmac",

    // Add image paths here to include photos in this aircraft's slideshow.

    photos: [
      "/images/2-1.jpg",

      "/images/WhatsApp-Image-2022-01-19-at-11.54.28-9.jpeg",

      "/images/WhatsApp-Image-2022-01-18-at-14.02.10-3.jpeg",
    ],
  },

  {
    name: "ATR 72-400 Freighter",

    category: "ATR 72-400 Charter",

    capacity: "70 PAX / 7.5T cargo",

    range: "1,528 km",

    img: "/images/5Y-DDI.jpg",

    alt: "ATR 72-400 parked at airport",

    photos: [
      "/images/5Y-DDI.jpg",

      "/images/5Y-DDI-2.jpg",

      "/images/5Y-DDI-3.jpg",

      "/images/5Y-DDI-4.jpg",

      "/images/5Y-DDI-5.jpg",
    ],
  },
];

// Add gallery photos here; place local image files in public/images first.

export const SERVICES = [
  {
    num: "01",

    title: "Air Cargo & Freight",

    desc: "Time-critical freight, perishables, pharmaceuticals, and mining logistics.",
  },

  {
    num: "02",

    title: "Medical Evacuation",

    desc: "Rapid-response aeromedical transport with certified medical crew and equipment.",
  },

  {
    num: "03",

    title: "Government & Defence",

    desc: "Dedicated air support for governmental agencies and peacekeeping operations.",
  },
];

export const DESTINATIONS = [
  "Somalia",

  "South Sudan",

  "Nairobi",

  "Libya",

  "Juba",

  "Mogadishu",

  "Ethiopia",
];
