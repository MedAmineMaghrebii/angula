import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { DemandeDerogationService } from '../../Services/demandederogationservice.service';
import { IdClientService } from '../../Services/id-client.service';
import { CompteUtilisateurService } from '../../Services/compte-utilisateur-service.service';
import { ClientServiceService } from '../../Services/client-service.service';
import { DemandeDerogation } from '../../models/demande-derogation';
import { StatutDerogation } from '../../models/StatutDerogation.enum';
import { Router } from '@angular/router';
import { CritereEligibiliteService } from '../../Services/critere-eligibiliteservice.service';

@Component({
  selector: 'app-main-deroga',
  standalone: false,
  templateUrl: './main-deroga.component.html',
  styleUrl: './main-deroga.component.css'
})
export class MainDerogaComponent implements OnInit {
  motif:string='';
  offreForm = new FormGroup({
    nombreCheques: new FormControl<number | null>(
      null,
      [Validators.required, Validators.min(15), Validators.max(25)]
    ),
    plafondParCheque: new FormControl<number | null>(
      null,
      [Validators.required, Validators.min(700), Validators.max(1200)]
    ),   
    motif: new FormControl<string>('', [Validators.required, Validators.minLength(50)])

  });

  id: string | undefined;
  critere :any
  VueDemande : string ='';
  demandeDerogat :any ;
  myForm = new FormGroup({
    demandeDerogat: new FormControl('', [Validators.required, Validators.minLength(10)])
  });
  constructor(private  DemandeDerogationservice : DemandeDerogationService,
    private idclient: IdClientService ,
    private compteUtilisateurService : CompteUtilisateurService,
    private clientService : ClientServiceService ,  
    private router   :Router,
    private critereservice :CritereEligibiliteService
  ){
  }
  ngOnInit(): void {
    this.idclient.getCompte().subscribe(compte => {
      if (compte) {
        this.id = compte.email;
        console.log(this.id)    

      }
    });
    this.idclient.getCompte().subscribe(compte => {
      if (compte) {
        this.id = compte.email;
  
        // ✅ On récupère les infos client ici
        this.compteUtilisateurService.getCompteUtilisateurById(this.id).subscribe({
          next: (compteUtilisateur) => {
            this.clientService.getClientByCompte(compteUtilisateur).subscribe({
              next: (client) => {
               
  
                this.critereservice.getCriteresByClientId(client.id).subscribe({
                  next: (critere) => {
                    this.critere = critere;
                    console.log("✅ Critère reçu :", this.critere);
                  },
                  error: (err) => {
                    console.error("❌ Erreur lors du chargement des critères", err);
                  }
                });
              }
            });
          }
        });
      }
    });
  }
 
  envoye() {
    if (this.id) {
      this.compteUtilisateurService.getCompteUtilisateurById(this.id).subscribe({
        next: (response) => {
          this.clientService.getClientByCompte(response).subscribe({
            next: (leclient) => {
              console.log(leclient)
              // Fusion des trois champs en une seule raison (texte)
              const nombreCheques = this.offreForm.get('nombreCheques')?.value ?? '';
              const plafondParCheque = this.offreForm.get('plafondParCheque')?.value ?? '';
              const motif = this.offreForm.get('motif')?.value ?? '';
              
              // Fusion des informations en une seule chaîne pour la raison
              const raison = `Nombre de chèques: ${nombreCheques}, Plafond par chèque: ${plafondParCheque} TND, Motif: ${motif}`;
  
              const statut = StatutDerogation.EN_COURS_DEXAMEN;
              const datecreation = new Date();   
              const demande = new DemandeDerogation(raison, statut, leclient, datecreation);
  
              // Création de la demande
              this.DemandeDerogationservice.createDemande(demande).subscribe({
                next: (vali) => {
                  this.VueDemande = 't';
                  this.router.navigate(['/DemandeCarnetCheque']);
                },
                error: (err) => {
                  console.error("Erreur lors de la création de la demande", err);
                }
              });
            },
            error: (err) => {
              console.error("Erreur lors de la récupération du client", err);
            }
          });
        },
        error: (err) => {
          console.error("Erreur lors de la récupération du compte utilisateur", err);
        }
      });
    }
  }
  
    
      
      }
    
 

