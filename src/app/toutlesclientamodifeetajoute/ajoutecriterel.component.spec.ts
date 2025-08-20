import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AjoutecriterelComponent } from './ajoutecriterel.component';

describe('AjoutecriterelComponent', () => {
  let component: AjoutecriterelComponent;
  let fixture: ComponentFixture<AjoutecriterelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AjoutecriterelComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AjoutecriterelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
