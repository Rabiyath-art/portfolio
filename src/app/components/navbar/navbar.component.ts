import { AfterViewInit, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-navbar',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './navbar.component.html',
    styleUrl: './navbar.component.scss'
})
export class NavbarComponent implements AfterViewInit {

    activeSection = 'about';

    ngAfterViewInit(): void {

        const sections = document.querySelectorAll('section[id]');

        const observer = new IntersectionObserver(
            (entries) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {
                        this.activeSection = entry.target.id;
                    }

                });

            },
            {
                threshold: 0.4
            }
        );

        sections.forEach(section => observer.observe(section));
    }

}