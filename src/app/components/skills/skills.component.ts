import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skills',
  imports: [CommonModule],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss'
})
export class SkillsComponent {
  skills = [
    {
      title: 'Frontend Development',
      icon: '💻',
      technologies: [
        'Angular',
        'React',
        'TypeScript',
        'JavaScript',
        'HTML5',
        'SCSS',
        'Bootstrap'
      ]
    },
    {
      title: 'Backend Development',
      icon: '⚙️',
      technologies: [
        'Laravel',
        'PHP',
        'Node.js',
        'Express.js',
        'REST APIs'
      ]
    },
    {
      title: 'Database',
      icon: '🗄️',
      technologies: [
        'MongoDB',
        'MySQL'
      ]
    },
    {
      title: 'Tools & Platforms',
      icon: '🛠️',
      technologies: [
        'Git',
        'GitHub',
        'Docker',
        'Postman',
        'Figma'
      ]
    }
  ];
}
