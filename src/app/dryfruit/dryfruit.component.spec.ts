import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DryfruitComponent } from './dryfruit.component';

describe('DryfruitComponent', () => {
  let component: DryfruitComponent;
  let fixture: ComponentFixture<DryfruitComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DryfruitComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DryfruitComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
