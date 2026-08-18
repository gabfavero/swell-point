import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AspiComponente } from './aspi-componente';

describe('AspiComponente', () => {
  let component: AspiComponente;
  let fixture: ComponentFixture<AspiComponente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AspiComponente],
    }).compileComponents();

    fixture = TestBed.createComponent(AspiComponente);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
