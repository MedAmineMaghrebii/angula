import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllagenceComponent } from './allagence.component';

describe('AllagenceComponent', () => {
  let component: AllagenceComponent;
  let fixture: ComponentFixture<AllagenceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AllagenceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AllagenceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
