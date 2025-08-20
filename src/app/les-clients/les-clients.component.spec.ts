import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LesClientsComponent } from './les-clients.component';

describe('LesClientsComponent', () => {
  let component: LesClientsComponent;
  let fixture: ComponentFixture<LesClientsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LesClientsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LesClientsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
