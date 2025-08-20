import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModifieClientComponent } from './modifie-client.component';

describe('ModifieClientComponent', () => {
  let component: ModifieClientComponent;
  let fixture: ComponentFixture<ModifieClientComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ModifieClientComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModifieClientComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
