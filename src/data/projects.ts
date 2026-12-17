export interface Project {
  title: string;
  description: string;
  tags: string[];
  tech: string[];
  image?: string;
  link?: string;
  icon?: string;
  customClass?: string;
}

const defaultIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="project-placeholder-icon"><path d="M2 3h20v14H2z"></path><path d="M8 21h8"></path><path d="M12 17v4"></path></svg>`;

export const projects: Project[] = [
  {
    title: "Gestcore",
    description: "Plataforma SaaS avanzada para la gestión integral de cartera y cobranza bancaria.",
    tags: ["SaaS", "FinTech", "Dashboard"],
    tech: ["HTML5", "CSS3", "JavaScript"],
    image: "/projects/gestcore.png",
    link: "https://www.gestcore.com",
    icon: defaultIcon,
    customClass: "zoom-img"
  },
  {
    title: "Centemotor",
    description: "Plataforma automotriz integral para exhibición de vehículos, financiamiento y retomas.",
    tags: ["Web App", "Automotriz", "CRM"],
    tech: ["React", "CSS3", "JavaScript"],
    image: "/projects/centemotor.png",
    link: "https://centemotor.com",
    icon: defaultIcon,
    customClass: "zoom-img"
  }
];
