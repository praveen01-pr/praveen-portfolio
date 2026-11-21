export interface Profile {
  id: string;
  name: string;
  title: string;
  bio: string;
  location: string;
  email: string;
  profileImage: string;
  resumeUrl: string;
  githubUrl: string;
  linkedinUrl: string;
}

export interface Skill {
  id: string;
  name: string;
  category: string;
  icon?: string;
  displayOrder: number;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  detailedDescription?: string;
  technologies: string[];
  imageUrl?: string;
  githubUrl?: string;
  liveDemoUrl?: string;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  description: string;
  startDate: string;
  endDate?: string;
  technologies?: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  specialization?: string;
  startYear: string;
  endYear: string;
  description?: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  credentialUrl?: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  status: 'UNREAD' | 'READ';
}

export interface AuthResponse {
  token: string;
  type: string;
  username: string;
  email: string;
  role: string;
}

export interface DashboardStats {
  totalProjects: number;
  totalSkills: number;
  totalMessages: number;
  unreadMessages: number;
  totalExperience: number;
  recentMessages: ContactMessage[];
  recentlyUpdatedProjects: Project[];
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}
