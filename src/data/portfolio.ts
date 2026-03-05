export interface PersonalInfo {
  name: string;
  title: string;
  phone: string;
  email: string;
  linkedin: string;
  location: string;
  objective: string;
}

export interface Education {
  degree: string;
  institution: string;
  grade: string;
  year: string;
}

export interface Internship {
  title: string;
  company: string;
  period: string;
  description: string;
  technologies?: string[];
}

export interface Project {
  title: string;
  year: string;
  description: string;
  technologies: string[];
}

export interface Certification {
  title: string;
  organization: string;
  year: string;
  description: string;
}

export interface Skill {
  category: string;
  items: string[];
}

export const personalInfo: PersonalInfo = {
  name: "MEGHANA C N",
  title: "Information Science Graduate",
  phone: "9632757457",
  email: "meghanaa2109@gmail.com",
  linkedin: "https://www.linkedin.com/in/meghanacn/",
  location: "Bangalore – 560100",
  objective: "Highly motivated and detail-oriented Information Science graduate seeking an entry-level position to leverage technical skills and contribute to innovative projects within an innovative and growth-oriented organization"
};

export const education: Education[] = [
  {
    degree: "Bachelor of Engineering, Information Science",
    institution: "Engineering College",
    grade: "CGPA: 7.7",
    year: "2025"
  },
  {
    degree: "Pre-University Course",
    institution: "Narayana PU College",
    grade: "86%",
    year: "2021"
  },
  {
    degree: "Secondary School",
    institution: "Acts Secondary School",
    grade: "85%",
    year: "2019"
  }
];

export const internships: Internship[] = [
  {
    title: "Web Development Intern",
    company: "Syntex Hub",
    period: "2025",
    description: "Worked on React-based web applications, focusing on UI development, state management, and component optimization. Integrated REST APIs using fetch and Axios, handling loading states, error handling, and response formatting. Implemented DataGrid features including sorting, filtering, scroll handling, date-range filters, and responsive height management.",
    technologies: ["React", "JavaScript", "REST APIs", "Axios", "UI/UX"]
  },
  {
    title: "Software Development Intern",
    company: "Rooman Technologies",
    period: "2024-2025",
    description: "Enhanced coding skills through Rooman Interleap, improved problem-solving via MCQ assessments, and collaborated with a team of 4 on an IBM e-commerce project, utilizing strong communication and teamwork skills. Received soft skills training from the Wadhwani Foundation.",
    technologies: ["Team Collaboration", "E-commerce", "IBM Technologies", "Soft Skills"]
  },
  {
    title: "Web Development Intern",
    company: "DevMinds",
    period: "2023",
    description: "Developed innovative project using modern technologies such as HTML, CSS, and JavaScript.",
    technologies: ["HTML", "CSS", "JavaScript"]
  },
  {
    title: "Python Intern",
    company: "Vemana Institute of Technology",
    period: "2023",
    description: "Utilized Python to automate data analysis tasks and create data visualizations.",
    technologies: ["Python", "Data Analysis", "Data Visualization"]
  }
];

export const projects: Project[] = [
  {
    title: "Healthcare Application Website",
    year: "2024",
    description: "Designed and developed a user-friendly interface for patients and healthcare providers to facilitate efficient interaction. Implemented an appointment booking system with real-time availability checking to optimize scheduling. Ensured cross-platform compatibility with responsive design for seamless access across mobile and desktop devices.",
    technologies: ["Web Development", "UI/UX", "Responsive Design", "Real-time Systems"]
  },
  {
    title: "DBMS Mini Project - Taxi Management System",
    year: "2024",
    description: "Designed and implemented a normalized database schema with optimized relationships between five tables (Customer, Taxi, Driver, Booking, and Payment) using MySQL, Java, HTML, and PHP.",
    technologies: ["MySQL", "Java", "HTML", "PHP", "Database Design"]
  },
  {
    title: "Full Stack Thrift Store Website",
    year: "2023",
    description: "Developed a responsive and dynamic e-commerce website featuring product browsing, shopping cart functionality, and integrated payment processing. Implemented an inventory management system using MongoDB to efficiently track stock levels and manage product data.",
    technologies: ["Full Stack Development", "E-commerce", "MongoDB", "Payment Integration", "Inventory Management"]
  }
];

export const certifications: Certification[] = [
  {
    title: "Tata Cyber Security Analyst",
    organization: "Forage",
    year: "2025",
    description: "Collaborated with a Cyber security Consulting team on an IAM simulation for Tata Consultancy Services, gaining expertise in IAM principles."
  },
  {
    title: "Tata Data Visualization: Empowering Business with Effective Insights",
    organization: "Forage",
    year: "2025",
    description: "Developed data visualizations for a Tata Consultancy Services simulation to support executive decision-making through clear and insightful data analysis."
  },
  {
    title: "BCG Data Science Job Simulation",
    organization: "Forage",
    year: "2025",
    description: "Utilized Pandas and NumPy for efficient data analysis and employed data visualization techniques for insightful trend interpretation."
  }
];

export const technicalSkills: Skill[] = [
  {
    category: "Programming Languages",
    items: ["Python 3", "C++", "Java", "JavaScript", "TypeScript"]
  },
  {
    category: "Frameworks & Libraries",
    items: ["React", "Angular", "Node.js"]
  },
  {
    category: "Web Technologies",
    items: ["HTML/CSS", "REST APIs", "Responsive Design"]
  },
  {
    category: "Databases",
    items: ["MySQL", "MongoDB"]
  },
  {
    category: "Tools & Platforms",
    items: ["VS Code", "Git", "Vercel", "Axios"]
  }
];

export const keySkills = [
  "Web Design",
  "Leadership", 
  "Adaptability",
  "Problem Solving",
  "Team Collaboration",
  "Communication"
];

export const interests = [
  "Travelling",
  "Exploring new cultures", 
  "Reading Books",
  "Music"
];