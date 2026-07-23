import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

@Component({
    selector: 'app-experience',
    imports: [CommonModule, MatIconModule],
    templateUrl: './experience.component.html',
    styleUrl: './experience.component.scss'
})
export class ExperienceComponent {
    experiences = [
        {
            company: 'Chrono Data Trends',
            role: 'Angular Developer',
            duration: 'Apr 2025 - Present',
            location: 'Madurai',
            highlights: [
                'Developed the LazyPickaxe crypto mining platform using Angular and Astro.',
                'Integrated Spring Boot REST APIs for mining workflows and user management.',
                'Built real-time dashboards using ECharts and WebSockets.',
                'Implemented SSR, SEO optimization, and Bitcoin/Lightning payment workflows.',
                'Developed the Jamku Admin Dashboard with attendance, task, stage, and analytics modules.'
            ],
            skills: [
                'Angular', 'React', 'Astro', 'Node.js', 'MongoDB',
                'Express.js', 'TypeScript', 'Bootstrap', 'SCSS',
                'Docker', 'N8N', 'Figma'
            ]
        },

        {
            company: 'NB Media Tech',
            role: 'Angular Developer',
            duration: 'Jan 2025 - Apr 2025',
            location: 'Madurai',
            highlights: [
                'Designed and developed landing pages for business websites.',
                'Created posters and banners for marketing campaigns.',
                'Contributed to the UI/UX design of the Vidhvaa Web Application.',
                'Worked closely with the development team to deliver quality solutions.'
            ],
            skills: [
                'Angular',
                'Razorpay ',
                'HTML',
                'CSS',
                'JavaScript',
                'Figma'
            ]
        },

        {
            company: 'Sirahu Technologies & Profit.co',
            role: 'UI Developer',
            duration: 'Sep 2024 - Jan 2025',
            location: 'Madurai',
            highlights: [
                'Developed new features for the Profit.co web application using Angular.',
                'Built responsive UI components and reusable modules.',
                'Implemented feature enhancements based on business requirements.'
            ],
            skills: [
                'Angular',
                'TypeScript',
                'HTML',
                'CSS',
                'REST API'
            ]
        },

        {
            company: 'Bracezin Technologies',
            role: 'Full Stack Developer',
            duration: 'Apr 2023 - Sep 2024',
            location: 'Madurai',
            highlights: [
                'Developed Xent Money Transfer Platform using Angular.',
                'Built the City Mobile user kiosk application and admin panel using Angular and Laravel.',
                'Developed Social CRM with ticket management, chatbot and post scheduling.',
                'Worked on frontend, backend and REST API integration.'
            ],
            skills: [
                'Angular',
                'Laravel',
                'MySQL',
                'REST API'
            ]
        },

        {
            company: 'HandBuilt Apps',
            role: 'Frontend Developer',
            duration: 'Jul 2019 - Aug 2020',
            location: 'Sivakasi',
            highlights: [
                'Developed the Dofe news and blogging platform using WordPress and PHP.',
                'Built the Gresam corporate website using HTML and CSS.',
                'Created responsive user interfaces for multiple client projects.'
            ],
            skills: [
                'HTML5',
                'CSS3',
                'Bootstrap',
                'JavaScript',
                'WordPress',
                'PHP'
            ]
        }
    ];
}
