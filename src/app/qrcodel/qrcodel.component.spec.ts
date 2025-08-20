import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QrcodelComponent } from './qrcodel.component';

describe('QrcodelComponent', () => {
  let component: QrcodelComponent;
  let fixture: ComponentFixture<QrcodelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QrcodelComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QrcodelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
