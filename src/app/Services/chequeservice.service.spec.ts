import { TestBed } from '@angular/core/testing';

import { ChequeserviceService } from './chequeservice.service';

describe('ChequeserviceService', () => {
  let service: ChequeserviceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ChequeserviceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
