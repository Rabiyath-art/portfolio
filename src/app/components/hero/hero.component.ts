import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { GradientBallComponent } from '../gradient-ball/gradient-ball.component';

@Component({
  selector: 'app-hero',
  imports: [CommonModule, MatButtonModule, GradientBallComponent],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss'
})
export class HeroComponent {
  developerCode = `
const developer = {
    name: "Rabiyath Beevi",
    role: "Full Stack Developer",
    frontend: ["Angular", "React"],
    backend: ["Laravel", "Node.js"],
    database: ["MySQL", "MongoDB"]
}
`;
}
