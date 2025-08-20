import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TraitemenetchequeagenceComponent } from './traitemenetchequeagence.component';

describe('TraitemenetchequeagenceComponent', () => {
  let component: TraitemenetchequeagenceComponent;
  let fixture: ComponentFixture<TraitemenetchequeagenceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TraitemenetchequeagenceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TraitemenetchequeagenceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
