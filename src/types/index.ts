export interface MenuItem {
  slug: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  bestseller: boolean;
  available: boolean;
}

export interface Branch {
  id: string;
  name: string;
  slug: string;
  address: string;
  district: string;
  city: string;
  phone: string;
  openingHours: string;
  lat?: number;
  lng?: number;
  mapsUrl?: string;
  image?: string;
}

export interface Promotion {
  id: string;
  title: string;
  description: string;
  banner?: string;
  startDate?: string;
  endDate?: string;
  link?: string;
  isDemo: boolean;
}

export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  image: string;
  author?: string;
}

export interface JobPosting {
  id: string;
  slug: string;
  title: string;
  department: string;
  location: string;
  description: string;
  requirements: string[];
  benefits: string[];
  postedAt: string;
}

export interface SiteConfig {
  brand: {
    name: string;
    shortName: string;
    tagline: string;
    description: string;
    logo?: string;
    logoText?: string;
  };
  company: {
    name: string;
    address: string;
    hotline: string;
    email: string;
    taxCode?: string;
  };
  socials: {
    facebook?: string;
    tiktok?: string;
    youtube?: string;
    zalo?: string;
  };
  orderingLinks: {
    grabFood?: string;
    shopeeFood?: string;
    beFood?: string;
  };
  seo: {
    defaultTitle: string;
    defaultDescription: string;
    siteUrl?: string;
  };
}
