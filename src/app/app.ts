import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface NavItem {
  label: string;
  href: string;
}

interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

interface Stat {
  label: string;
  value: string;
}

interface SkillCategory {
  category: string;
  items: string[];
}

interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  image: string;
  github?: string;
  demo?: string;
}

interface PortfolioData {
  name: string;
  greeting: string;
  title: string;          // e.g. "Full Stack Web Developer"
  description: string;    // short tagline
  profileImage: string;
  about: string;
  email: string;
  location: string;
  stats: Stat[];
  skills: SkillCategory[];
  projects: Project[];
  socialLinks: SocialLink[];
}

@Component({
  selector: 'app-root',
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  currentYear = new Date().getFullYear();

  navItems: NavItem[] = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' }
  ];

  portfolio: PortfolioData = {
    name: 'Sudhanshu Maurya',
    greeting: 'Hi, I\'m',
    title: 'Full Stack Web Developer',
    description: 'I build fast, modern web applications from pixel-perfect UIs to scalable backends.',
    profileImage: '/my-photo.jpeg',
    about: 'I\'m a full stack web developer who loves turning ideas into real, scalable products. From responsive, accessible frontends in Angular and React to robust APIs with Node.js and modern databases, I focus on clean code, performance, and great user experience. I enjoy learning new tools, shipping production-ready features, and collaborating with teams to solve real-world problems.',
    email: 'sudhanshumauryaspn@gmail.com',
    location: 'Jaipur, Rajasthan',
    stats: [
      { label: 'Projects Completed', value: '15+' },
      { label: 'Years Experience', value: '4.5+' },
      { label: 'Happy Clients', value: '15+' }
    ],
    skills: [
      {
        category: 'Frontend',
        items: ['Angular', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'SCSS']
      },
      {
        category: 'Backend',
        items: ['Node.js', 'Express', 'REST APIs']
      },
      {
        category: 'Tools & Others',
        items: ['Git', 'AWS', 'Mysql', 'Cursor AI', 'VS Code']
      }
    ],
    projects: [
      {
        id: 1,
        title: 'The Laundry Walas',
        description: 'A comprehensive service platform featuring a robust Admin Panel for order management and an automated billing system that generates professional digital invoices for customers.',
        image: '/web/laundry.png',
        technologies: ['Angular', 'Node.js', 'MySQL', 'Express', 'PDFKit', 'Bootstrap'],
        github: '',
        demo: 'https://thelaundrywalas.com/'
      },
      {
        id: 2,
        title: 'Luxx Laundry Service',
        description: 'A premium laundry management system with a dedicated administrative dashboard. Streamlines the workflow from pickup to delivery, including automated bill generation and financial reporting.',
        image: '/web/laundry2.png',
        technologies: ['Angular', 'Node.js', 'MySQL', 'Express', 'PDFKit', 'SCSS'],
        github: '',
        demo: 'https://theluxxlaundry.com'
      },
      {
        id: 3,
        title: 'RO Water Admin Panel',
        description: 'A specialized E-commerce administrative suite for water purification services, enabling efficient inventory management and order processing.',
        image: '/web/ro.png',
        technologies: ['Angular', 'Node.js', 'MySQL', 'Bootstrap', 'Vercel'],
        github: 'https://github.com/sudhanshu-2000/RO-Admin-Panel',
        demo: 'https://ro-admin-panel.vercel.app'
      },
      {
        id: 4,
        title: 'Code Globle Air Freshner',
        description: 'An elegant, high-conversion product showcase website built with a focus on high performance and responsive user experience.',
        image: '/web/code.png',
        technologies: ['HTML5', 'CSS3', 'Bootstrap', 'jQuery'],
        github: 'https://github.com/sudhanshu-2000/stelina',
        demo: 'https://stelina.vercel.app/'
      },
      {
        id: 5,
        title: 'Vanguard Education',
        description: 'A professional educational portal designed to streamline the enrollment process and showcase academic programs to prospective students.',
        image: '/web/venguard.png',
        technologies: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript', 'jQuery'],
        github: 'https://github.com/sudhanshu-2000/venguard',
        demo: 'https://vanguardbusinessschool.in/'
      },
      {
        id: 6,
        title: 'NRI MBBS Admissions',
        description: 'A dedicated lead-generation platform for medical admissions, focusing on accessibility and clear user journeys for international students.',
        image: '/web/nrimbbs.png',
        technologies: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript'],
        github: '',
        demo: 'https://www.mbbsnriseat.com/'
      },
      {
        id: 7,
        title: 'Medical College Admissions',
        description: 'A comprehensive educational consultancy website providing detailed institutional data and admission assistance for medical aspirants.',
        image: '/web/medical.png',
        technologies: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript'],
        github: '',
        demo: 'https://medicalcollegeadmissions.co.in/'
      },
    ],
    socialLinks: [
      { name: 'GitHub', url: 'https://github.com', icon: '💻' },
      { name: 'LinkedIn', url: 'https://www.linkedin.com/in/sudhanshumauryaab89aa196', icon: '💼' },
      // { name: 'Twitter', url: 'https://twitter.com', icon: '🐦' },
      { name: 'Email', url: 'mailto:sudhanshumauryaspn@gmail.com', icon: '📧' }
    ]
  };

  scrollToSection(event: Event, href: string): void {
    event.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}