import { TestBed } from '@angular/core/testing';

import { ArtigoPraias } from './artigo.praias';

describe('ArtigoPraias', () => {
  let service: ArtigoPraias;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ArtigoPraias);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
