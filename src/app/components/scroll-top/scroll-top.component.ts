import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

@Component({
    selector: 'app-scroll-top',
    imports: [CommonModule, MatIconModule],
    templateUrl: './scroll-top.component.html',
    styleUrl: './scroll-top.component.scss'
})
export class ScrollTopComponent {
    showButton = false;

    @HostListener('window:scroll')
    onScroll(): void {
        this.showButton = window.scrollY > 300;
    }

    scrollToTop(): void {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
}
