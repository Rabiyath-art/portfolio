import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-gradient-ball',
  imports: [],
  templateUrl: './gradient-ball.component.html',
  styleUrl: './gradient-ball.component.scss'
})
export class GradientBallComponent {
  @Input() size = 250;

  @Input() top = '0';

  @Input() left = 'auto';

  @Input() right = 'auto';

  @Input() bottom = 'auto';

  @Input() gradient =
    'linear-gradient(135deg, #6366f1, #8b5cf6)';

  @Input() delay = '0s';
}
