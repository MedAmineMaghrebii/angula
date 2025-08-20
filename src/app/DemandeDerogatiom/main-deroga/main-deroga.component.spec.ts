import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MainDerogaComponent } from './main-deroga.component';

describe('MainDerogaComponent', () => {
  let component: MainDerogaComponent;
  let fixture: ComponentFixture<MainDerogaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MainDerogaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MainDerogaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
