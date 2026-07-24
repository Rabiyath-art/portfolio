import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import AOS from 'aos';

import { LoaderComponent } from '../loader/loader.component';

import { NavbarComponent } from '../navbar/navbar.component';
import { DesktopMenuComponent } from '../desktop-menu/desktop-menu.component';
import { HeroComponent } from '../hero/hero.component';
import { StatComponent } from '../stat/stat.component';
import { AboutComponent } from '../about/about.component';
import { SkillsComponent } from '../skills/skills.component';
import { CertificationComponent } from '../certification/certification.component';
import { ExperienceComponent } from '../experience/experience.component';
import { ProjectsComponent } from '../projects/projects.component';
import { ContactComponent } from '../contact/contact.component';
import { FooterComponent } from '../footer/footer.component';
import { ScrollTopComponent } from '../scroll-top/scroll-top.component';

@Component({
    selector: 'app-main',
    imports: [CommonModule, LoaderComponent, NavbarComponent, DesktopMenuComponent, HeroComponent, StatComponent, AboutComponent, SkillsComponent, CertificationComponent, ExperienceComponent, ProjectsComponent, ContactComponent, FooterComponent, ScrollTopComponent],
    templateUrl: './main.component.html',
    styleUrl: './main.component.scss'
})
export class MainComponent implements OnInit {

    loading = true;

    ngOnInit(): void {
        AOS.init({
            duration: 1000,
            once: true
        });

        window.onload = () => {
            setTimeout(() => {
                this.loading = false;
            }, 1500);
        }
    }
}
