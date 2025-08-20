import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddcritereComponent } from './addcritere.component';

describe('AddcritereComponent', () => {
  let component: AddcritereComponent;
  let fixture: ComponentFixture<AddcritereComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddcritereComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddcritereComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
