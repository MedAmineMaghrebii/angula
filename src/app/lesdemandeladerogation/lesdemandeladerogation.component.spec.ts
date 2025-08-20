import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LesdemandeladerogationComponent } from './lesdemandeladerogation.component';

describe('LesdemandeladerogationComponent', () => {
  let component: LesdemandeladerogationComponent;
  let fixture: ComponentFixture<LesdemandeladerogationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LesdemandeladerogationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LesdemandeladerogationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
