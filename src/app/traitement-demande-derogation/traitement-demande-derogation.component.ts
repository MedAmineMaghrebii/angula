
import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { CarnetCheque } from '../models/carnet-cheque';
import { ReactiveFormsModule } from '@angular/forms';
import { response } from 'express';
import { ActivatedRoute, Router } from '@angular/router';
import { DemandeCarnetChequeService } from '../Services/demande-carnet-service.service';
import { DemandeDerogationService } from '../Services/demandederogationservice.service';
import { ClientServiceService } from '../Services/client-service.service';
import { CritereEligibiliteService } from '../Services/critere-eligibiliteservice.service';
import { CarnetChequeService } from '../Services/carnet-cheque-service.service';

@Component({
  selector: 'app-traitement-demande-derogation',
  standalone: false,
  templateUrl: './traitement-demande-derogation.component.html',
  styleUrl: './traitement-demande-derogation.component.css'
})
export class TraitementDemandeDerogationComponent {
  idDerogation!: number;
   critereEligibilite :any
   demandederogation :any

  carnetChequeForm = new FormGroup({
    NombresPage: new FormControl<number | null>(
      null,
      [Validators.required, Validators.min(15), Validators.max(25)]
    ),
    PlafondParCheque: new FormControl<number | null>(
      null,
      [Validators.required, Validators.min(700), Validators.max(1200)]
    )
    
  });  
   
  constructor(private route: ActivatedRoute,
    private router :Router ,
    private Demandecarnetservice :DemandeCarnetChequeService
    , private demandeDerogationservice : DemandeDerogationService,
    private clientservice :ClientServiceService ,
    private critereservice :CritereEligibiliteService,
    private carnetservice :CarnetChequeService
  ) {}

  ngOnInit(): void {
    this.idDerogation = Number(this.route.snapshot.paramMap.get('id'));
    console.log('📌 ID Derogation récupéré :', this.idDerogation);
    this.getCritere();
  
  }


  getCritere(){
    this.demandeDerogationservice.getDemandeById(this.idDerogation).subscribe({
      next : (ledemande)=>{
        this.demandederogation =ledemande
        this.critereservice.getCriteresByClientId(ledemande.client.id).subscribe({
          next :(response)=>{
           this.critereEligibilite = response
          }
        })
      }
    })
  }
  valide() {
    const nombrePages = this.carnetChequeForm.value.NombresPage ?? 0;
    const plafond = this.carnetChequeForm.value.PlafondParCheque ?? 0;
    
    this.demandeDerogationservice.updateStatutValide(this.idDerogation, nombrePages, plafond).subscribe({
      next: (lecarnet) => {
        if(lecarnet){
          this.carnetservice.genererCheques(lecarnet.idCarnetCheque!).subscribe({
            next :(lecarnet)=>{
              console.log(lecarnet)
              
            }
  
          })
          console.log("Statut mis à jour avec succès !"); 
          this.router.navigate(['/AllDemandeDerogation']);
        }
        },
       
      error: (err) => {
        console.error("Erreur lors de la mise à jour :", err);
      }
    });
  }  
  refuse(){
    this.demandeDerogationservice.updateStatutRefuse(this.idDerogation).subscribe({
          next: () => {
            this.router.navigate(['/AllDemandeDerogation']);

      },
      error: (err) => {
      }
    })
  }
}
   