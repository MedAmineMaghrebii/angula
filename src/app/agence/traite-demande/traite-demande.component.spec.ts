import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TraiteDemandeComponent } from './traite-demande.component';

describe('TraiteDemandeComponent', () => {
  let component: TraiteDemandeComponent;
  let fixture: ComponentFixture<TraiteDemandeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TraiteDemandeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TraiteDemandeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
