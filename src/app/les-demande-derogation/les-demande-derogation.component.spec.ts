import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LesDemandeDerogationComponent } from './les-demande-derogation.component';

describe('LesDemandeDerogationComponent', () => {
  let component: LesDemandeDerogationComponent;
  let fixture: ComponentFixture<LesDemandeDerogationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LesDemandeDerogationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LesDemandeDerogationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
