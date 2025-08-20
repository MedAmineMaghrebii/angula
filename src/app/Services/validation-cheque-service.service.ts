import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ValidationChequeService {
  private chequeTrouveKey = 'cheque_trouve';
  
  private clientApplicationKey = 'client_application';
  private clientDeChequeKey = 'client_de_cheque';
private montantChequeKey = 'montant_cheque';

  private isBrowser: boolean;
  
  private chequeTrouveSubject = new BehaviorSubject<any>(null);
  private montantChequeSubject = new BehaviorSubject<number | null>(null);
  private clientApplicationSubject = new BehaviorSubject<any>(null);
  private clientDeChequeSubject = new BehaviorSubject<any>(null);

  // Observables
  chequeTrouve$ = this.chequeTrouveSubject.asObservable();
  montantCheque$ = this.montantChequeSubject.asObservable();
  clientApplication$ = this.clientApplicationSubject.asObservable();
  clientDeCheque$ = this.clientDeChequeSubject.asObservable();

  constructor(@Inject(PLATFORM_ID) platformId: Object) {
    this.isBrowser = isPlatformBrowser(platformId);
  
    const savedMontantCheque = localStorage.getItem(this.montantChequeKey);
if (savedMontantCheque) {
  this.montantChequeSubject.next(Number(savedMontantCheque));
}

    if (this.isBrowser) {
      const savedChequeTrouve = localStorage.getItem(this.chequeTrouveKey);
      const savedClientApplication = localStorage.getItem(this.clientApplicationKey);
      const savedClientDeCheque = localStorage.getItem(this.clientDeChequeKey);

      if (savedChequeTrouve) {
        this.chequeTrouveSubject.next(JSON.parse(savedChequeTrouve));
      }

      if (savedClientApplication) {
        this.clientApplicationSubject.next(JSON.parse(savedClientApplication));
      }

      if (savedClientDeCheque) {
        this.clientDeChequeSubject.next(JSON.parse(savedClientDeCheque));
      }
    }
  }
setMontantCheque(value: number): void {
  if (this.isBrowser) {
    localStorage.setItem(this.montantChequeKey, value.toString());
  }
  this.montantChequeSubject.next(value);
}

  // Setters
  setChequeTrouve(value: any): void {
    if (this.isBrowser) {
      localStorage.setItem(this.chequeTrouveKey, JSON.stringify(value));
    }
    this.chequeTrouveSubject.next(value);
  }

  setClientApplication(value: any): void {
    if (this.isBrowser) {
      localStorage.setItem(this.clientApplicationKey, JSON.stringify(value));
    }
    this.clientApplicationSubject.next(value);
  }

  setClientDeCheque(value: any): void {
    if (this.isBrowser) {
      localStorage.setItem(this.clientDeChequeKey, JSON.stringify(value));
    }
    this.clientDeChequeSubject.next(value);
  }

  // Getters (valeurs actuelles si besoin sans subscribe)
  getChequeTrouve(): any {
    return this.chequeTrouveSubject.getValue();
  }

  getClientApplication(): any {
    return this.clientApplicationSubject.getValue();
  }

  getClientDeCheque(): any {
    return this.clientDeChequeSubject.getValue();
  }
getMontantCheque(): number | null {
  return this.montantChequeSubject.getValue();
}

  // Clear
  clear(): void {
    if (this.isBrowser) {
      localStorage.removeItem(this.chequeTrouveKey);
      localStorage.removeItem(this.clientApplicationKey);
      localStorage.removeItem(this.clientDeChequeKey);
        localStorage.removeItem(this.montantChequeKey);

    }
    this.chequeTrouveSubject.next(null);
    this.montantChequeSubject.next(null);
    this.clientApplicationSubject.next(null);
    this.clientDeChequeSubject.next(null);
  }
}
