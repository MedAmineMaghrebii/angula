import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VerifierOtpComponent } from './verifier-otp.component';

describe('VerifierOtpComponent', () => {
  let component: VerifierOtpComponent;
  let fixture: ComponentFixture<VerifierOtpComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [VerifierOtpComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VerifierOtpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
