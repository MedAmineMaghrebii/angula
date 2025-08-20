import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LaValidationChequeComponent } from './la-validation-cheque.component';

describe('LaValidationChequeComponent', () => {
  let component: LaValidationChequeComponent;
  let fixture: ComponentFixture<LaValidationChequeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LaValidationChequeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LaValidationChequeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
