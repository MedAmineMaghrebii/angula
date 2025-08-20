import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateParameterecritereComponent } from './update-parameterecritere.component';

describe('UpdateParameterecritereComponent', () => {
  let component: UpdateParameterecritereComponent;
  let fixture: ComponentFixture<UpdateParameterecritereComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UpdateParameterecritereComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateParameterecritereComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
