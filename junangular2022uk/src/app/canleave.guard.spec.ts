import { TestBed } from '@angular/core/testing';

import { CanleaveGuard } from './canleave.guard';

describe('CanleaveGuard', () => {
  let guard: CanleaveGuard;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    guard = TestBed.inject(CanleaveGuard);
  });

  it('should be created', () => {
    expect(guard).toBeTruthy();
  });
});
