import { TestBed } from '@angular/core/testing';

import { CarnetChequeServiceService } from './carnet-cheque-service.service';

describe('CarnetChequeServiceService', () => {
  let service: CarnetChequeServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CarnetChequeServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
