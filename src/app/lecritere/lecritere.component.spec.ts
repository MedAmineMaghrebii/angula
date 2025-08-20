import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LecritereComponent } from './lecritere.component';

describe('LecritereComponent', () => {
  let component: LecritereComponent;
  let fixture: ComponentFixture<LecritereComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LecritereComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LecritereComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
