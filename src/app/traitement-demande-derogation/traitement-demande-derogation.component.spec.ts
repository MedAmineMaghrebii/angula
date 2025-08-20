import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TraitementDemandeDerogationComponent } from './traitement-demande-derogation.component';

describe('TraitementDemandeDerogationComponent', () => {
  let component: TraitementDemandeDerogationComponent;
  let fixture: ComponentFixture<TraitementDemandeDerogationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TraitementDemandeDerogationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TraitementDemandeDerogationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
