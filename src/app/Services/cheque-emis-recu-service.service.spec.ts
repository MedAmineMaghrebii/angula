import { TestBed } from '@angular/core/testing';

import { ChequeEmisRecuServiceService } from './cheque-emis-recu-service.service';

describe('ChequeEmisRecuServiceService', () => {
  let service: ChequeEmisRecuServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ChequeEmisRecuServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
