import { TestBed } from '@angular/core/testing';

import { ValidationChequeServiceService } from './validation-cheque-service.service';

describe('ValidationChequeServiceService', () => {
  let service: ValidationChequeServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ValidationChequeServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
