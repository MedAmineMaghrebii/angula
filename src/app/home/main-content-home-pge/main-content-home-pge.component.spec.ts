import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MainContentHomePgeComponent } from './main-content-home-pge.component';

describe('MainContentHomePgeComponent', () => {
  let component: MainContentHomePgeComponent;
  let fixture: ComponentFixture<MainContentHomePgeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MainContentHomePgeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MainContentHomePgeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
