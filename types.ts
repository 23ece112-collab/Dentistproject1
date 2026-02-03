
export interface TeamMember {
  name: string;
  role: string;
  image: string;
  email: string;
  link: string;
}

export interface ServiceItem {
  title: string;
  description: string;
}

export interface Testimonial {
  text: string;
  author: string;
  role: string;
  image: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}
