export interface Project {
  id: string;
  title: string;
  role: string;
  description: string;
  tech: string[];
  link: string;
  details: string; // Detailed description for AI context
}

export interface Experience {
  id: string;
  year: string;
  title: string;
  organization: string;
  description: string;
}
