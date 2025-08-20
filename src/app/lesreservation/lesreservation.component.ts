import { Component, OnInit } from '@angular/core';
import { IdClientService } from '../Services/id-client.service';
import { AgenceServiceService } from '../Services/agence-service.service';
import { ReservationService } from '../Services/reservationservice.service';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-lesreservation',
  templateUrl: './lesreservation.component.html',
  standalone :false ,
  styleUrls: ['./lesreservation.component.css']  // Attention: c'est styleUrls et non styleUrl
})
export class LesreservationComponent implements OnInit { 
  agence: any;
  lesreservation: any[] = [];  // tableau initialisé vide  
  searchForm!: FormGroup;   // <-- déclaration FormGroup

  constructor(
    private utilisateurService: IdClientService, 
    private agenceService: AgenceServiceService,
        private fb: FormBuilder,  // <-- injecter FormBuilder
    private reservationservice: ReservationService , 
    private router : Router
  ) {}

  ngOnInit(): void {
      this.searchForm = this.fb.group({
   numIdentite: ['', [
      Validators.required,
      Validators.pattern(/^\d{8}$/)  // exactement 8 chiffres
    ]]    })
    this.utilisateurService.getCompte().subscribe({
      next: compte => {
        if (compte) {
          this.agenceService.getAgenceByCompte(compte).subscribe({
            next: (agence) => {
              this.agence = agence;

              this.reservationservice.getReservationsBeneficiaires(agence.idAgence!).subscribe({
                next: (reservations) => {
                  this.lesreservation = reservations;
                },
                error: (err) => {
                  console.error("Erreur lors de la récupération des réservations :", err);
                }
              });
            },
            error: (err) => {
              console.error("Erreur lors de la récupération de l'agence :", err);
            }
          });
        }
      },
      error: (err) => {
        console.error("Erreur lors de la récupération du compte utilisateur :", err);
      }
    });
  }
  traiterReservation(idReservation: number) {
  this.router.navigate(['/TraiteCheque', idReservation]);
}
  rechercherParBeneficiaire() {
    const numIdentite = this.searchForm.get('numIdentite')?.value;
    if (numIdentite) {
      this.reservationservice.getByBeneficiaireNumIdentite(numIdentite).subscribe({
        next: (data) => {
          this.lesreservation = data;
        },
        error: () => {
          this.lesreservation = [];
        }
      });
    }
  }

  rechercherParExpediteur() {
    const numIdentite = this.searchForm.get('numIdentite')?.value;
    if (numIdentite) {
      this.reservationservice.getByExpediteurNumIdentite(numIdentite).subscribe({
        next: (data) => {
          this.lesreservation = data;
        },
        error: () => {
          this.lesreservation = [];
        }
      });
    }
  }
}
