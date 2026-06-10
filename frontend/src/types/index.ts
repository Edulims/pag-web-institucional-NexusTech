export interface NavLink {
  label: string;
  href: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  avatar: string;
  linkedin: string;
  tags?: string[];
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export interface Value {
  icon: string;
  title: string;
  description: string;
}

export interface Case {
  id: number;
  title: string;
  client: string;
  category: string;
  description: string;
  result: string;
  tags: string[];
  image: string;
}

export interface Partner {
  name: string;
  logo: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
  result: string;
}

export interface Plan {
  name: string;
  price: string;
  period: string;
  tagline: string;
  features: string[];
  badge?: string;
  highlight?: boolean;
}
