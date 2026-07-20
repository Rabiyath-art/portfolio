import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-projects',
    imports: [CommonModule],
    templateUrl: './projects.component.html',
    styleUrl: './projects.component.scss'
})
export class ProjectsComponent {
    projects = [
        {
            title: 'LazyPickaxe',
            category: 'Crypto Mining Platform',
            description: 'Mining rig rental platform with real-time analytics, payment integration and SEO optimization.',
            technologies: ['Angular', 'Astro', 'Spring Boot', 'WebSockets'],
            github: '#',
            live: '#'
        },

        {
            title: 'Jamku Dashboard',
            category: 'Business Dashboard',
            description: 'Attendance, task, stage, and team management dashboard with analytics.',
            technologies: ['Angular', 'Angular Material', 'REST API'],
            github: '#',
            live: '#'
        },

        {
            title: 'Social CRM',
            category: 'Customer Support System',
            description: 'Help desk with chatbot, ticketing system, and post scheduling.',
            technologies: ['Angular', 'Laravel', 'MySQL'],
            github: '#',
            live: '#'
        },

        {
            title: 'Xent',
            category: 'Money Transfer',
            description: 'Digital money transfer platform with multilingual support.',
            technologies: ['Angular', 'REST API'],
            github: '#',
            live: '#'
        }
    ];
}
