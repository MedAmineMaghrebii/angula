import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AjouteagenceComponent } from './ajouteagence.component';

describe('AjouteagenceComponent', () => {
  let component: AjouteagenceComponent;
  let fixture: ComponentFixture<AjouteagenceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AjouteagenceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AjouteagenceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
