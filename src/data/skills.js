import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaJava,
  FaGitAlt,
  FaGithub,
  FaDatabase,
} from 'react-icons/fa'
import {
  SiSpringboot,
  SiHibernate,
  SiMysql,
  SiSelenium,
  SiPostman,
  SiEclipseide,
} from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'
import { TbTestPipe } from 'react-icons/tb'

// Single source of truth for the Skills section. Update percentages or
// add new entries here — no JSX changes required.
export const skillCategories = [
  {
    id: 'frontend',
    title: 'Frontend',
    skills: [
      { name: 'HTML', level: 90, icon: FaHtml5 },
      { name: 'CSS', level: 85, icon: FaCss3Alt },
      { name: 'JavaScript', level: 80, icon: FaJs },
      { name: 'React', level: 75, icon: FaReact },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    skills: [
      { name: 'Core Java', level: 90, icon: FaJava },
      { name: 'Spring Boot', level: 82, icon: SiSpringboot },
      { name: 'Hibernate', level: 78, icon: SiHibernate },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    skills: [{ name: 'MySQL', level: 85, icon: SiMysql }],
  },
  {
    id: 'testing',
    title: 'Testing',
    skills: [
      { name: 'Manual Testing', level: 80, icon: TbTestPipe },
      { name: 'Selenium', level: 65, icon: SiSelenium },
      { name: 'JUnit', level: 70, icon: FaDatabase },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    skills: [
      { name: 'Git', level: 85, icon: FaGitAlt },
      { name: 'GitHub', level: 85, icon: FaGithub },
      { name: 'VS Code', level: 88, icon: VscVscode },
      { name: 'Eclipse', level: 80, icon: SiEclipseide },
      { name: 'Postman', level: 78, icon: SiPostman },
    ],
  },
]
