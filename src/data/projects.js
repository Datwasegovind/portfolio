// Content lives here so new projects can be added without touching JSX.
// `categories` drives the filter pills in the Projects section — keep
// values lowercase and consistent with the `category` field below.
export const projectFilters = ['All', 'Java', 'React', 'Testing']

export const projects = [
  {
    id: 'sugarcane-erp',
    title: 'Sugarcane ERP System',
    category: ['Java'],
    description:
      'A full-scale ERP platform that digitalises end-to-end sugar factory operations — replacing manual registers with a single automated, data-driven system.',
    tech: ['Java', 'Spring Boot', 'Hibernate', 'MySQL', 'React'],
    features: [
      'Farmer Management',
      'Procurement',
      'Inventory Control',
      'Customer Management',
      'Real-Time Reports',
    ],
    // TODO: replace with your actual project screenshot
    image: '/projects/sugarcane-erp.svg',
    liveUrl: '#', // TODO: add live demo link
    githubUrl: '#', // TODO: add GitHub repo link
  },
  {
    id: 'portfolio-website',
    title: 'Portfolio Website',
    category: ['React'],
    description:
      'This site — a dark, glassmorphic personal portfolio built to present projects, skills and experience with production-quality motion design.',
    tech: ['React', 'Vite', 'Framer Motion', 'CSS3'],
    features: ['Responsive design', 'Scroll animations', 'Theming', 'A11y-first markup'],
    image: '/projects/portfolio.svg',
    liveUrl: '#',
    githubUrl: '#', // TODO: add GitHub repo link
  },
  {
    id: 'weather-app',
    title: 'Weather App',
    category: ['React'],
    description:
      'A responsive weather lookup app fetching live conditions and short-term forecasts for any city, with graceful loading and error states.',
    tech: ['React', 'JavaScript', 'REST API', 'CSS3'],
    features: ['City search', 'Live forecast', 'Responsive UI'],
    image: '/projects/weather-app.svg',
    liveUrl: '#', // TODO: add live demo link
    githubUrl: '#', // TODO: add GitHub repo link
  },
  {
    id: 'task-manager',
    title: 'Task Manager',
    category: ['Java', 'Testing'],
    description:
      'A CRUD task management application with status tracking and priority levels, covered by manual and automated test cases.',
    tech: ['Java', 'Spring Boot', 'MySQL', 'JUnit'],
    features: ['Task CRUD', 'Priority tagging', 'Status workflow'],
    image: '/projects/task-manager.svg',
    liveUrl: '#', // TODO: add live demo link
    githubUrl: '#', // TODO: add GitHub repo link
  },
]
