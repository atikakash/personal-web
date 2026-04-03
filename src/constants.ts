import { Project, EducationItem, Skill, BlogPost } from './types';

export const PROJECTS: Project[] = [
  {
    title: "PHP Web Application Project",
    description: "Developed a PHP MVC-based web system with user registration, login, profile update, and account deletion functionality.",
    tech: ["PHP", "MySQL", "MVC"],
    github: "https://github.com/atikakash/php-mvc-login",
    highlight: true
  },
  {
    title: "Facial Recognition & Attendance",
    description: "Built facial recognition and attendance systems using CNN, MobileNetV2, and U-Net with TensorFlow, Keras, and OpenCV.",
    tech: ["Python", "TensorFlow", "Keras", "OpenCV"],
    github: "https://github.com/atikakash/facial-recognition"
  },
  {
    title: "Super Shop Management System",
    description: "A comprehensive management system built in C# featuring CRUD-based inventory management.",
    tech: ["C#", "CRUD", "Desktop App"],
    github: "https://github.com/atikakash/super-shop-mgmt"
  },
  {
    title: "Data Science Analysis",
    description: "Comparative Text Mining Analysis of AI and Non-AI Research Papers.",
    tech: ["Python", "NumPy", "Pandas", "Scikit-learn"],
    github: "https://github.com/atikakash/data-science-analysis"
  }
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "B.Sc. in Computer Science & Engineering",
    institution: "American International University Bangladesh",
    year: "2022 - 2026",
    description: "Focusing on software engineering, data structures, and web technologies. Current CGPA: 3.22"
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Agricultural University College Mymensingh",
    year: "2018 - 2020",
    description: "Science group with a focus on Mathematics and Physics. Achieved GPA: 5.00"
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "Haluaghat Govt. Adarsha High School",
    year: "2016 - 2018",
    description: "Science group. Achieved GPA: 4.94. Haluaghat, Mymensingh"
  }
];

export const SKILLS: Skill[] = [
  { name: "Python (Advanced)", level: 95 },
  { name: "PHP", level: 85 },
  { name: "JavaScript", level: 80 },
  { name: "C#", level: 75 },
  { name: "C++", level: 70 },
  { name: "MySQL", level: 85 }
];

export const CURRENTLY_LEARNING: string[] = [
  "Deep Learning (TensorFlow/Keras)",
  "Computer Vision",
  "Advanced Database Systems",
  "Artificial Intelligence"
];

export const BLOG_POSTS: BlogPost[] = [
  {
    title: "How I built my first PHP login system",
    excerpt: "A deep dive into the challenges and triumphs of creating a secure authentication system from scratch using MVC architecture.",
    date: "March 15, 2024",
    link: "#"
  },
  {
    title: "Common mistakes beginners make in web development",
    excerpt: "Reflecting on my journey and identifying the pitfalls every aspiring developer should avoid in their first year.",
    date: "February 10, 2024",
    link: "#"
  }
];

export const SOCIAL_LINKS = {
  github: "https://github.com/atikakash",
  linkedin: "https://www.linkedin.com/in/atikur-akash",
  facebook: "https://www.facebook.com/share/1Avu6K3uzo/?mibextid=wwXIfr",
  whatsapp: "https://wa.me/8801997449690",
  email: "atikakash1111@gmail.com"
};
