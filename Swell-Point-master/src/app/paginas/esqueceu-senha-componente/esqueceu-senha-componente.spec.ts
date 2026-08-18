import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EsqueceuSenhaComponente } from './esqueceu-senha-componente';

describe('EsqueceuSenhaComponente', () => {
  let component: EsqueceuSenhaComponente;
  let fixture: ComponentFixture<EsqueceuSenhaComponente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EsqueceuSenhaComponente],
    }).compileComponents();

    fixture = TestBed.createComponent(EsqueceuSenhaComponente);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
