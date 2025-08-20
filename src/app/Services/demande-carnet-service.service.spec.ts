import { TestBed } from '@angular/core/testing';

import { DemandeCarnetServiceService } from './demande-carnet-service.service';

describe('DemandeCarnetServiceService', () => {
  let service: DemandeCarnetServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DemandeCarnetServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
