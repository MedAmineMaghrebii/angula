import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { BehaviorSubject } from 'rxjs';
import { CompteUtilisateur } from '../models/compte-utilisateur';

@Injectable({
  providedIn: 'root'
})
export class IdClientService {
  private compteKey = 'compte_utilisateur';
  private isBrowser: boolean;

  private compteSubject = new BehaviorSubject<CompteUtilisateur | null>(null);

  constructor(@Inject(PLATFORM_ID) platformId: Object) {
    this.isBrowser = isPlatformBrowser(platformId); 

    if (this.isBrowser) {
      const saved = localStorage.getItem(this.compteKey);
      if (saved) {
        this.compteSubject.next(JSON.parse(saved));
      }
    }
  }

  setCompte(compteUtilisateur: CompteUtilisateur): void {
    if (this.isBrowser) {
      localStorage.setItem(this.compteKey, JSON.stringify(compteUtilisateur));
    }
    this.compteSubject.next(compteUtilisateur);
  }

  getCompte() {
    return this.compteSubject.asObservable();
  }

  clearCompte(): void {
    if (this.isBrowser) {
      localStorage.removeItem(this.compteKey);
    }
    this.compteSubject.next(null);
  }
}
