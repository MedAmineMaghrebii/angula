import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MotdePasseClientComponent } from './motde-passe-client.component';

describe('MotdePasseClientComponent', () => {
  let component: MotdePasseClientComponent;
  let fixture: ComponentFixture<MotdePasseClientComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MotdePasseClientComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MotdePasseClientComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
