export interface Link {
  id: string;
  title: string;
  url: string;
  icon?: string;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserProfile {
  username: string;
  displayName: string;
  avatarUrl?: string;
  bio?: string;
  theme: {
    primaryColor: string;
    secondaryColor: string;
    darkMode: boolean;
  };
  links: Link[];
}