export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  detailedInfo: string;
  iconName: string; // Dynamic icon from lucide-react
  glowColor: "pink" | "cyan" | "gold" | "orange";
  image: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: "Kitchen" | "Living Room" | "Bedroom" | "Office" | "Ceiling" | "TV Unit" | "All";
  image: string;
  tagline: string;
  location: string;
  completionYear: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  location: string;
  comment: string;
  rating: number;
  avatar: string;
}

export interface StatItem {
  value: string;
  label: string;
  iconName: string;
  subText: string;
  colorClass: string;
}

export interface ContactFormData {
  fullName: string;
  phoneNumber: string;
  serviceInterest: string;
  budgetRange: string;
  additionalMessage: string;
}
