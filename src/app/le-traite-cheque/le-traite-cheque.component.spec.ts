import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LeTraiteChequeComponent } from './le-traite-cheque.component';

describe('LeTraiteChequeComponent', () => {
  let component: LeTraiteChequeComponent;
  let fixture: ComponentFixture<LeTraiteChequeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LeTraiteChequeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LeTraiteChequeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
