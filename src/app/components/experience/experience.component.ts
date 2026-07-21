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
            description:
                'Designed landing pages, posters, banners, and contributed to the Vidhvaa web application.',
            skills: [
                'Angular',
                'React',
                'Astro',
                'Node JS',
                'MongoDB',
                'Express Js',
                'TypeScript',
                'Bootstrap',
                'SCSS',
                'N8N',
                'Docker',
                'Figma'
            ]
        },
        {
            company: 'NB Media Tech',
            role: 'Angular Developer',
            duration: 'Jan 2025 - Apr 2025',
            location: 'Madurai',
            description:
                'Built responsive interfaces and collaborated with the team to deliver high-quality solutions.',
            skills: [
                'Angular',
                'HTML',
                'CSS',
                'JavaScript'
            ]
        },
        {
            company: 'Sirahu Technologies & Profit.co',
            role: 'UI Developer',
            duration: 'Sep 2024 - Jan 2025',
            location: 'Madurai',
            description:
                'Developed Dofe and corporate websites using Angular, PHP, HTML, and CSS.',
            skills: [
                'Angular',
                'PHP',
                'MySQL',
                'HTML',
                'CSS'
            ]
        },
        {
            company: 'Bracezin Technologies',
            role: 'Full Stack Developer',
            duration: 'Apr 2023 - Sep 2024',
            location: 'Madurai',
            description:
                'Worked on Social CRM, City Mobile, Xent, and Jamku dashboard.',
            skills: [
                'Angular',
                'Laravel',
                'Node.js',
                'MongoDB',
                'REST API'
            ]
        },
        {
            company: 'HandBuilt Apps',
            role: 'Frontend Developer',
            duration: 'July 2019 - Aug 2020',
            location: 'Sivakasi',
            description:
                'Worked on Social CRM, City Mobile, Xent, and Jamku dashboard.',
            skills: [
                'HTML',
                'CSS',
                'Bootstrap',
                'JavaScript'
            ]
        }
    ];
    // experiences = [
    //     {
    //         company: 'Chrono Data Trends',
    //         role: 'Angular Developer',
    //         duration: 'Apr 2025 - Present',
    //         location: 'Madurai',
    //         description: 'Designed landing pages, posters, banners, and contributed to the Vidhvaa web application.'
    //     },
    //     {
    //         company: 'NB Media Tech',
    //         role: 'Angular Developer',
    //         duration: 'Jan 2025 - Apr 2025',
    //         location: 'Madurai',
    //         description: 'Built responsive interfaces and collaborated with the team to deliver high-quality solutions.'
    //     },
    //     {
    //         company: 'Sirahu Technologies & Profit.co',
    //         role: 'UI Developer',
    //         duration: 'Sep 2024 - Jan 2025',
    //         location: 'Madurai',
    //         description: 'Developed Dofe and corporate websites using Angular, PHP, HTML, and CSS.'
    //     },
    //     {
    //         company: 'Bracezin Technologies',
    //         role: 'Full Stack Developer',
    //         duration: 'Apr 2023 - Sep 2024',
    //         location: 'Madurai',
    //         description: 'Worked on Social CRM, City Mobile, Xent, and Jamku dashboard.'
    //     },
    //     {
    //         company: 'HandBuilt Apps',
    //         role: 'Frontend Developer',
    //         duration: 'July 2019 - Aug 2020',
    //         location: 'Sivakasi',
    //         description: 'Worked on Social CRM, City Mobile, Xent, and Jamku dashboard.'
    //     }
    // ];
}
