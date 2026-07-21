import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-certification',
    imports: [CommonModule],
    templateUrl: './certification.component.html',
    styleUrl: './certification.component.scss'
})
export class CertificationComponent {


    certificates = [
        {
            title: 'The Complete Digital Marketing Course - 12 Courses in 1',
            provider: 'Udemy',
            year: '2025',
            icon: 'fas fa-bullhorn',
            link: '#'
        },
        {
            title: 'UI/UX Designer and Graphic Designer',
            provider: 'Image Creative Education, Madurai',
            year: '2022 - 2023',
            icon: 'fas fa-palette',
            link: '#'
        },
        {
            title: 'Diploma in Computer Hardware and Servicing',
            provider: 'Ayya Nadar Janaki Ammal College, Sivakasi',
            year: '2016 - 2017',
            icon: 'fas fa-computer',
            link: '#'
        }
    ];
}
