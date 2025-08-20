import { Component } from '@angular/core';
import { Reservation } from '../models/reservation';
import { ActivatedRoute, Router } from '@angular/router';
import { ReservationService } from '../Services/reservationservice.service';
import { CompteBancaire } from '../models/compte-bancaire';
import { CompteBancaireService } from '../Services/compte-bancaire.service';
import { ChequeserviceService } from '../Services/chequeservice.service';
import { EtatCheque } from '../models/etat-cheque.enum';
import { ChequeEmisRecuService } from '../Services/cheque-emis-recu-service.service';
import { ChequeEmisRecu } from '../models/cheque-emis-recu';

@Component({
  selector: 'app-traitemenetchequeagence',
  standalone: false,
  templateUrl: './traitemenetchequeagence.component.html',
  styleUrl: './traitemenetchequeagence.component.css'
})
export class TraitemenetchequeagenceComponent {
  reservation?: Reservation;
  message1: string = '';
  message2: string = '';
  showValidateButton = false;
  showRejectButton = false;

  constructor(
    private route: ActivatedRoute,
    private reservationService: ReservationService,
    private compteService: CompteBancaireService,
    private chequeserv: ChequeserviceService,
    private chequeemirecuserv: ChequeEmisRecuService,
    private rout: Router ,
    private leservicecomptebancairela :CompteBancaireService
  ) {}

 ngOnInit(): void {
  const id = Number(this.route.snapshot.paramMap.get('id'));
  if (!id) {
    this.message1 = 'ID de réservation invalide.';
    return;
  }

  this.reservationService.getReservation(id).subscribe({
    next: res => {
      this.reservation = res;
      // Vérification par ID de réservation 
      this.chequeemirecuserv.getById(id).subscribe({
        next: existing => {
          if (existing) {
            this.message1 = '✅ Cette réservation a déjà été traitée.';
            this.showValidateButton = false;
            this.showRejectButton = false;
          } else {
            this.checkReservationValidity();
          }
        },
        error: err => {
          console.error('Erreur lors de la vérif. du traitement', err);
          this.checkReservationValidity(); 
        }
      });
    },
    error: err => {
      this.message1 = 'Erreur lors du chargement de la réservation.';
      console.error(err);
    }
  });
}


  checkReservationValidity(): void {
    if (!this.reservation) return;

    let conditionDateDepassee = false;
    let conditionSoldeInsuffisant = false;

    const now = new Date();
    const resDate = new Date(this.reservation.dateReservation);
    const daysDiff = (now.getTime() - resDate.getTime()) / (1000 * 3600 * 24);

    if (daysDiff > 8) {
      this.message1 = "⚠️ La date de réservation dépasse 8 jours.";
      conditionDateDepassee = true;
    }

    this.compteService.getCompteById(this.reservation.expediteur.compteBancaire.ncp).subscribe({
      next: (compte) => {
        if (compte.solde < this.reservation!.montant) {
          this.message2 = `❌ Solde insuffisant (${compte.solde} TND) pour un chèque de ${this.reservation!.montant} TND.`;
          conditionSoldeInsuffisant = true;
        }

        this.showValidateButton = !conditionDateDepassee && !conditionSoldeInsuffisant;
        this.showRejectButton = conditionDateDepassee || conditionSoldeInsuffisant;
      },
      error: (err) => {
        this.message2 = "Erreur lors de la vérification du solde.";
        console.error(err);
      }
    });
  }

  validerReservation(): void {
    if (!this.reservation) return;

    this.chequeserv.changerEtatCheque(this.reservation.cheque.numero, EtatCheque.PAYE);
    const chequeemirecu = new ChequeEmisRecu(
      this.reservation.cheque,
      this.reservation.beneficiaire,
      this.reservation.expediteur,
      EtatCheque.PAYE,
      this.reservation.dateReservation
    );
    this.chequeemirecuserv.create(chequeemirecu).subscribe({
      next : (emi)=>{
        let solde = this.reservation?. expediteur.compteBancaire.solde!- this.reservation?.montant!
        const lenv =new CompteBancaire(this.reservation?.expediteur.compteBancaire.ncp!,this.reservation?.expediteur.compteBancaire.chapitre!
          ,this.reservation?.expediteur.compteBancaire.dateOuv!,this.reservation?.expediteur.compteBancaire.devise!,this.reservation?.expediteur.compteBancaire.intitule!
          ,solde
        )
this.leservicecomptebancairela.modifierCompte(this.reservation?.expediteur.compteBancaire.ncp!,lenv).subscribe({
next:()=>{
  this.reservationService.updateReservation(this.reservation?.idReservation!).subscribe({
    next :()=>{


    }
  })
}
}) 
     }
    });
    this.rout.navigate(['/Lesreservation']);
  }

  rejeterReservation(): void {
    if (!this.reservation) return;

    this.chequeserv.changerEtatCheque(this.reservation.cheque.numero!, EtatCheque.REJETE);
    const chequeemirecu = new ChequeEmisRecu(
      this.reservation.cheque,
      this.reservation.beneficiaire,
      this.reservation.expediteur,
      EtatCheque.REJETE,
      this.reservation.dateReservation
    );



















    this.chequeemirecuserv.create(chequeemirecu).subscribe({
      next:(t)=>{
console.log(t)
      }
    })
  
  }
}

