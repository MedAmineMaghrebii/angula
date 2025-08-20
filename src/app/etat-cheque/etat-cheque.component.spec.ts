import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EtatChequeComponent } from './etat-cheque.component';

describe('EtatChequeComponent', () => {
  let component: EtatChequeComponent;
  let fixture: ComponentFixture<EtatChequeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EtatChequeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EtatChequeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
