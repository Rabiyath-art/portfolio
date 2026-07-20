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

    @HostListener('window:scroll')
    onScroll(): void {

        this.menuItems.forEach(item => {

            const section = document.getElementById(item.id);

            if (section) {

                const top = section.offsetTop - 150;
                const bottom = top + section.offsetHeight;

                if (window.scrollY >= top && window.scrollY < bottom) {
                    this.activeSection = item.id;
                }

            }

        });

    }
}
