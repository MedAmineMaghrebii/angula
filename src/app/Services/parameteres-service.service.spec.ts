import { TestBed } from '@angular/core/testing';

import { ParameteresServiceService } from './parameteres-service.service';

describe('ParameteresServiceService', () => {
  let service: ParameteresServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ParameteresServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
