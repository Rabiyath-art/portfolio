import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';

@Component({
    selector: 'app-projects',
    imports: [CommonModule, MatCardModule],
    templateUrl: './projects.component.html',
    styleUrl: './projects.component.scss'
})
export class ProjectsComponent {
    projects = [
        {
            title: 'LazyPickaxe',
            category: 'Crypto Mining Platform',
            image: '/images/lp.jpg',
            description: 'Mining rig rental platform with real-time analytics, payment integration and SEO optimization.',
            technologies: ['Angular', 'Astro', 'Type Script', 'WebSockets'],
            live: 'https://lazypickaxe.com'
        },

        {
            title: 'Jamku Dashboard',
            category: 'Business Dashboard',
            image: '/images/jamku-dashboard.jpg',
            description: 'Attendance, task, stage, and team management dashboard with analytics.',
            technologies: ['Angular', 'Angular Material', 'REST API'],
            live: ''
        },

        {
            title: 'Social CRM',
            category: 'Customer Support System',
            image: '/images/scrm.jpg',
            description: 'Help desk with chatbot, ticketing system, and post scheduling.',
            technologies: ['Angular', 'Laravel', 'MySQL'],
            live: ''
        },

        {
            title: 'Xent',
            category: 'Money Transfer',
            image: '/images/lp.jpg',
            description: 'Digital money transfer platform with multilingual support.',
            technologies: ['Angular', 'REST API'],
            github: '#',
            live: 'https://www.xentworld.com'
        }
    ];
}
