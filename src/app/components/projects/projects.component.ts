import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

@Component({
    selector: 'app-projects',
    imports: [CommonModule, MatCardModule, MatIconModule],
    templateUrl: './projects.component.html',
    styleUrl: './projects.component.scss'
})
export class ProjectsComponent {
    projects = [
        {
            title: 'Foodie',
            category: 'Food Delivery & Restaurant Platform',
            image: '/images/foodie.webp',

            highlights: [
                'Built a modern food delivery platform using React, TypeScript and Bootstrap.',
                'Developed restaurant discovery, categories, collections, offers and restaurant detail pages.',
                'Implemented reusable restaurant and food menu components with dynamic cart interactions.',
                'Built a global shopping cart using React Context API with quantity management and persistent cart data.',
                'Implemented dynamic billing with subtotal, delivery fee, GST, discounts and total calculation.',
                'Developed checkout and order tracking workflows with live delivery status simulation and interactive map tracking.',
                'Created responsive UI with reusable components and mobile-friendly layouts.',
                'Integrated React Router for navigation between restaurants, cart, checkout and order tracking pages.'
            ],

            technologies: [
                'React 19',
                'TypeScript',
                'React Router',
                'Context API',
                'Bootstrap',
                'Leaflet',
                'REST API',
                'LocalStorage'
            ],

            live: 'foodie.vercel.app'
        },
        {
            title: 'LazyPickaxe',
            category: 'Crypto Mining Platform',
            image: '/images/lp.webp',
            highlights: [
                'Built a crypto mining rig rental platform using Angular and Astro.',
                'Integrated Bitcoin and Lightning Network payment workflows.',
                'Implemented real-time dashboards with ECharts and WebSockets.',
                'Optimized the application with SSR and SEO best practices.',
                'Developed responsive UI with a seamless rental and payment experience.'
            ],
            technologies: [
                'Angular',
                'Astro',
                'TypeScript',
                'WebSockets',
                'ECharts',
                'Spring Boot API'
            ],
            live: 'https://lazypickaxe.com'
        },

        {
            title: 'Jamku Dashboard',
            category: 'Business Dashboard',
            image: '/images/jamku-dashboard.webp',
            highlights: [
                'Developed an admin dashboard for employee and task management.',
                'Implemented attendance, stage, and work tracking modules.',
                'Built interactive analytics dashboards with Angular Material.',
                'Added advanced filtering, search, and responsive layouts.'
            ],
            technologies: [
                'Angular',
                'Angular Material',
                'REST API',
                'TypeScript'
            ],
            live: ''
        },

        {
            title: 'Social CRM',
            category: 'Customer Support System',
            image: '/images/scrm.webp',
            highlights: [
                'Developed a customer support platform with ticket management.',
                'Integrated chatbot, conversation, and post scheduling modules.',
                'Built responsive UI and connected Laravel REST APIs.',
                'Improved workflow management for customer support teams.'
            ],
            technologies: [
                'Angular',
                'Laravel',
                'MySQL',
                'REST API'
            ],
            live: ''
        },

        {
            title: 'City Mobile',
            category: 'Second-Hand Mobile Sales Platform',
            image: '/images/city-mobile-kiosk.webp',
            highlights: [
                'Developed a kiosk-based application for buying and selling second-hand mobile phones.',
                'Built the complete admin dashboard for managing products, customers, inventory, and orders.',
                'Implemented mobile buy-back and resale workflows with real-time inventory management.',
                'Integrated Laravel REST APIs for authentication, product management, and transactions.',
                'Designed responsive Angular interfaces to deliver a seamless user experience.'
            ],
            technologies: [
                'Angular',
                'Laravel',
                'MySQL',
                'REST API',
                'Bootstrap'
            ],
            live: ''
        },

        {
            title: 'Xent',
            category: 'Money Transfer Platform',
            image: '/images/mondey-transfer-xent.webp',
            highlights: [
                'Developed a secure international money transfer platform.',
                'Implemented multilingual support and responsive interfaces.',
                'Integrated REST APIs for transaction and user management.',
                'Built reusable Angular components for better maintainability.'
            ],
            technologies: [
                'Angular',
                'REST API',
                'TypeScript'
            ],
            live: 'https://www.xentworld.com'
        }
    ];

    expandedProjects: { [key: string]: boolean } = {};

    toggleProject(title: string) {
        this.expandedProjects[title] = !this.expandedProjects[title];
    }
}
