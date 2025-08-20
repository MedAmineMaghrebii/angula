import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdatecritereEligibiliteComponent } from './updatecritere-eligibilite.component';

describe('UpdatecritereEligibiliteComponent', () => {
  let component: UpdatecritereEligibiliteComponent;
  let fixture: ComponentFixture<UpdatecritereEligibiliteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UpdatecritereEligibiliteComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdatecritereEligibiliteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
