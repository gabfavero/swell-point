import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WslComponente } from './wsl-componente';

describe('WslComponente', () => {
  let component: WslComponente;
  let fixture: ComponentFixture<WslComponente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WslComponente],
    }).compileComponents();

    fixture = TestBed.createComponent(WslComponente);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
