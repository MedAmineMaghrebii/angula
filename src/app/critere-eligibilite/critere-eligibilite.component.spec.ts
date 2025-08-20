import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CritereEligibiliteComponent } from './critere-eligibilite.component';

describe('CritereEligibiliteComponent', () => {
  let component: CritereEligibiliteComponent;
  let fixture: ComponentFixture<CritereEligibiliteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CritereEligibiliteComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CritereEligibiliteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
