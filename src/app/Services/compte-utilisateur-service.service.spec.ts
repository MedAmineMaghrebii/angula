import { TestBed } from '@angular/core/testing';

import { CompteUtilisateurServiceService } from './compte-utilisateur-service.service';

describe('CompteUtilisateurServiceService', () => {
  let service: CompteUtilisateurServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CompteUtilisateurServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
