export type TeamMember = {
  id: number;
  name: string;
  role: string;
  image: string;
};

export type EventItem = {
  id: number;
  slug: string;
  title: string;
  date: string;
  image: string;
  excerpt: string;
  description: string;
  location: string;
};

export type EventRecord = {
  id: number;
  slug: string;
  title: string;
  event_date: string;
  image: string;
  excerpt: string;
  description: string;
  location: string;
  created_at?: string;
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
  created_at: Date
}