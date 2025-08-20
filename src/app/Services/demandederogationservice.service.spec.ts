import { TestBed } from '@angular/core/testing';

import { DemandederogationserviceService } from './demandederogationservice.service';

describe('DemandederogationserviceService', () => {
  let service: DemandederogationserviceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DemandederogationserviceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
