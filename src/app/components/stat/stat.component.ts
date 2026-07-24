import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

@Component({
    selector: 'app-stat',
    imports: [CommonModule, MatIconModule],
    templateUrl: './stat.component.html',
    styleUrl: './stat.component.scss'
})
export class StatComponent {

    stats = [
        {
            icon: 'work',
            value: '4+',
            title: 'Years Experience',
            description: 'Building scalable and modern web applications.'
        },
        {
            icon: 'rocket_launch',
            value: '8+',
            title: 'Projects Delivered',
            description: 'Successfully completed real-world software projects.'
        },
        {
            icon: 'workspace_premium',
            value: '3+',
            title: 'Certifications',
            description: 'Committed to continuous learning and improvement.'
        },
        {
            icon: 'code',
            value: '20+',
            title: 'Technologies',
            description: 'Frontend, backend, databases and modern tools.'
        }
    ];
}
