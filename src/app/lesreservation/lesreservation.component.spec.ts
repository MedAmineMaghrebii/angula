import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LesreservationComponent } from './lesreservation.component';

describe('LesreservationComponent', () => {
  let component: LesreservationComponent;
  let fixture: ComponentFixture<LesreservationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LesreservationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LesreservationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
