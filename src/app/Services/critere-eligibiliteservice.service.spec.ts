import { TestBed } from '@angular/core/testing';
import { CritereEligibiliteService } from './critere-eligibiliteservice.service'; // Assure-toi que le nom du fichier est correct

describe('CritereEligibiliteService', () => {
  let service: CritereEligibiliteService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CritereEligibiliteService);  // Utilise le bon nom ici
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
