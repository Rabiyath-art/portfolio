import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

@Component({
    selector: 'app-skills',
    imports: [CommonModule, MatIconModule],
    templateUrl: './skills.component.html',
    styleUrl: './skills.component.scss'
})
export class SkillsComponent {
    skills = [
        {
            title: 'Frontend Development',
            icon: 'code',
            technologies: [
                { name: 'Angular 18+', icon: 'fab fa-angular' },
                { name: 'Angular Material', icon: 'fab fa-angular' },
                { name: 'Astro', icon: 'fab fa-code' },
                { name: 'React', icon: 'fab fa-react' },
                { name: 'TypeScript', icon: 'devicon-typescript-plain' },
                { name: 'JavaScript', icon: 'fab fa-js' },
                { name: 'HTML5', icon: 'fab fa-html5' },
                { name: 'CSS', icon: 'fab fa-css' },
                { name: 'SCSS', icon: 'fab fa-sass' },
                { name: 'Bootstrap', icon: 'fab fa-bootstrap' },
                { name: 'Tailwind CSS', icon: 'fab fa-tailwind-css' }
            ]
        },

        {
            title: 'Backend Development',
            icon: 'dns',
            technologies: [
                { name: 'Laravel', icon: 'fab fa-laravel' },
                { name: 'PHP', icon: 'fab fa-php' },
                { name: 'Node.js', icon: 'fab fa-node-js' },
                { name: 'Express.js', icon: 'fas fa-server' },
                { name: 'REST APIs', icon: 'fas fa-plug' }
            ]
        },

        {
            title: 'Database',
            icon: 'storage',
            technologies: [
                { name: 'MongoDB', icon: 'fas fa-leaf' },
                { name: 'MySQL', icon: 'fas fa-database' }
            ]
        },

        {
            title: 'Tools & Platforms',
            icon: 'build',
            technologies: [
                { name: 'Git', icon: 'fab fa-git-alt' },
                { name: 'GitHub', icon: 'fab fa-github' },
                { name: 'GitLab', icon: 'fab fa-gitlab' },
                { name: 'n8n', icon: '' },
                { name: 'Docker', icon: 'fab fa-docker' },
                { name: 'Postman', icon: 'fas fa-paper-plane' },
                { name: 'Google Analytics', icon: 'fas fa-google' },
                { name: 'Microsoft Clarity', icone: 'fas fa-microsoft' }
            ]
        },

        {
            title: 'Design Tools',
            icon: 'palette',
            technologies: [
                { name: 'Figma', icon: 'fab fa-figma' },
                { name: 'Adobe Photoshop', icon: 'fas fa-image' },
                { name: 'Canva', icon: 'fas fa-paint-brush' }
            ]
        },

        {
            title: 'SEO & Marketing',
            icon: 'campaign',
            technologies: [
                { name: 'Technical SEO', icon: 'fas fa-search' },
                { name: 'On-Page SEO', icon: 'fas fa-chart-line' },
                { name: 'SSL/Performance Optimization', icon: 'fas fa-gauge-high' },
                { name: 'Social Media Marketing', icon: 'fas fa-hashtag' },
                { name: 'Content Strategy', icon: 'fas fa-pen-nib' }
            ]
        }
    ];
}
