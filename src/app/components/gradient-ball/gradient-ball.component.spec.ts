import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GradientBallComponent } from './gradient-ball.component';

describe('GradientBallComponent', () => {
  let component: GradientBallComponent;
  let fixture: ComponentFixture<GradientBallComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GradientBallComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GradientBallComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
