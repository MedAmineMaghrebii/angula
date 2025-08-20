import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlldemandelaComponent } from './alldemandela.component';

describe('AlldemandelaComponent', () => {
  let component: AlldemandelaComponent;
  let fixture: ComponentFixture<AlldemandelaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AlldemandelaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AlldemandelaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
