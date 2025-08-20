import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaindemandeComponent } from './maindemande.component';

describe('MaindemandeComponent', () => {
  let component: MaindemandeComponent;
  let fixture: ComponentFixture<MaindemandeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MaindemandeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MaindemandeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
