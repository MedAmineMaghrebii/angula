import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SideBarAgenceComponent } from './side-bar-agence.component';

describe('SideBarAgenceComponent', () => {
  let component: SideBarAgenceComponent;
  let fixture: ComponentFixture<SideBarAgenceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SideBarAgenceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SideBarAgenceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
