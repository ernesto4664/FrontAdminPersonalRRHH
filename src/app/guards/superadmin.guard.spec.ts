import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { SuperAdminGuard } from '../guards/superadmin.guard';

describe('superadminGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => new SuperAdminGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
