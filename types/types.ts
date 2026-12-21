export type TeamMember = {
  id: number;
  name: string;
  role: string;
  image: string;
};


export type BlogRecord = {
  id: number;
  slug: string;
  title: string;
  event_date: string;
  image: string;
  excerpt: string;
  content: string;
  location: string;
  created_at: Date;
  updated_at?: string;
};


export interface our_pillars_types {
  title: string
  content: string,
  icon: string,
  rotate: number
}


export interface Blog_Preview {
  image: string;
  title: string;
  excerpt: string;
  id: string;
  created_at: Date;
  slug: string
}