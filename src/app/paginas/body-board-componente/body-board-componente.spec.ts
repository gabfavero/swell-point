import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BodyBoardComponente } from './body-board-componente';

describe('BodyBoardComponente', () => {
  let component: BodyBoardComponente;
  let fixture: ComponentFixture<BodyBoardComponente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BodyBoardComponente],
    }).compileComponents();

    fixture = TestBed.createComponent(BodyBoardComponente);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
