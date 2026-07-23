import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-desktop-menu',
    imports: [CommonModule],
    templateUrl: './desktop-menu.component.html',
    styleUrl: './desktop-menu.component.scss'
})
export class DesktopMenuComponent {
    activeSection = 'hero';

    menuItems = [
        { id: 'hero', icon: 'fas fa-house' },
        { id: 'about', icon: 'fas fa-user' },
        { id: 'skills', icon: 'fas fa-code' },
        { id: 'experience', icon: 'fas fa-briefcase' },
        { id: 'projects', icon: 'fas fa-folder' },
        { id: 'contact', icon: 'fas fa-envelope' }
    ];

    ngOnInit(): void {
        this.onScroll();
    }

    @HostListener('window:scroll')
    onScroll(): void {

        const scrollPosition = window.scrollY + 200;

        for (const item of this.menuItems) {

            const section = document.getElementById(item.id);

            if (!section) continue;

            if (
                scrollPosition >= section.offsetTop &&
                scrollPosition < section.offsetTop + section.offsetHeight
            ) {
                this.activeSection = item.id;
                break;
            }
        }
    }
}
