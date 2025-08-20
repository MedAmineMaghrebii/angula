import { Component, OnInit } from '@angular/core';
import { IdClientService } from '../../Services/id-client.service';
import { DemandeCarnetChequeService } from '../../Services/demande-carnet-service.service';
import { ClientServiceService } from '../../Services/client-service.service';
import { CompteUtilisateurService } from '../../Services/compte-utilisateur-service.service';
import { response } from 'express';
import { CarnetChequeService } from '../../Services/carnet-cheque-service.service';
import { CritereEligibiliteService } from '../../Services/critere-eligibiliteservice.service';

@Component({
  selector: 'app-maindemande',
  standalone: false,
  templateUrl: './maindemande.component.html',
  styleUrl: './maindemande.component.css'
})
export class MaindemandeComponent   implements OnInit{
  id: string ='';
  messageAcceptation :string ='' ;
  messageAffiche : string ='t';
  showSidebar='true';
  DemandeDerogationAffiche='';

  messageRefuse :string ='';
  offreValidee :string ='';
    validationMessage :string ='';
    DemandeinferieurMois : string='';
    critere:any ; 
    offre :any ;
  ngOnInit(): void {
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
  
    this.verifierDemande();
    this.verifierDemandeDerogation();
  }
  


  constructor(private idclient: IdClientService ,
    private demandeCarnetService :DemandeCarnetChequeService
    , private clientService :ClientServiceService ,
    private compteUtilisateurService :CompteUtilisateurService ,
    private carnetservice : CarnetChequeService  ,
    private critereservice: CritereEligibiliteService // ✅ Ajouter ici

  ) {
    
    
   

  
}

faireDemande(){
  if(this.id){
  this.compteUtilisateurService.getCompteUtilisateurById(this.id).subscribe({
    next :(response ) =>{
        this.clientService.getClientByCompte(response).subscribe({
          next :(leclient ) =>{
               this.demandeCarnetService.verifierEligibiliteEtGetOffre(leclient.id).subscribe({
                next :(offre)=>{
                  if(offre){
                    console.log(offre)
                    this.offre =offre
                    this.messageAcceptation ='Votre Demande est accepte '
                    this.messageAffiche ='';

                  }else{
                   this.messageRefuse='Votre Demande est refuse '
                   this.messageAffiche ='';
                                       console.log(offre)

                  // this.demandeCarnetService.creeCarnetEtOuDemande(leclient.id).subscribe({
                  //  next :(response)=>{

//},error :(err)=>{
                  ///    
                    }
                 //  })
//
                 /// }
               // },error :(err)=>{

                }
               })
          },error :(err)=>{
 console.log(err)
          }

        })
    },error :(err)=>{

    }
  }

  )
  }
}
valideDemande(){
  if(this.id){
    this.compteUtilisateurService.getCompteUtilisateurById(this.id).subscribe({
      next :(response ) =>{
          this.clientService.getClientByCompte(response).subscribe({
            next :(leclient ) =>{
                 this.demandeCarnetService.creeCarnetEtOuDemande(leclient.id).subscribe({
                  next :(response)=>{
                   //taaml ng id ll div il kol ken aaml carnet cheque mrigel itwari il contenu imtaa il
                   this.messageAcceptation='';
                   this.messageAffiche='';
                   this.validationMessage = 'Votre demande a été validée avec succès ! Voici les détails de l’offre choisie :';
                   this.offreValidee ='t';
                   console.log(response?.idCarnetCheque)
                         this.carnetservice.getDernierCarnetParClient(leclient.id).subscribe({
                           next :(lecarnet)=>{ 
                            this.carnetservice.genererCheques(lecarnet.idCarnetCheque!).subscribe({
                             next :()=>{
                              
                             }
                            })


                           }
                         })
                  },error :(err)=>{
  
                  }
                 })
            },error :(err)=>{
  
            }
  
          })
      },error :(err)=>{
  
      }
    }
  
    )
    }
}
verifierDemande() {
  if (!this.id) return;

  // Récupérer le compte utilisateur par ID
  this.compteUtilisateurService.getCompteUtilisateurById(this.id).subscribe({
    next: (compte) => {
      // Récupérer le client en fonction du compte
      this.clientService.getClientByCompte(compte).subscribe({
        next: (leclient) => {
          // Vérifier la période de validité de la demande
          this.demandeCarnetService.verifierPeriodeDeValidite(leclient.id).subscribe({
            next: (estValide) => {
              console.log("Résultat de la vérification:", estValide);

              // Si la période n'est pas valide (moins de 30 jours depuis la dernière demande)
              if (estValide) {
                 this.DemandeinferieurMois = 'Vous avez encore des chèques non émis.';
                 this.messageAffiche = ''; // Cacher le bouton si la période est invalide
                 this.critere='';
              } else {
                // Si la période est valide, le client peut faire une nouvelle demande
                this.messageAffiche = 't'; // Afficher le bouton si la période est valide
                this.DemandeinferieurMois = ''; // Réinitialiser le message d'erreur
              }
            },
            error: (err) => {
              console.error("Erreur dans vérification de la période", err);
              this.DemandeinferieurMois = 'Erreur lors de la vérification de la période de validité.';
            }
          });
        },
        error: (err) => {
          console.error("Erreur lors de la récupération du client", err);
          this.DemandeinferieurMois = 'Erreur lors de la récupération des informations du client.';
        }
      });
    },
    error: (err) => {
      console.error("Erreur lors de la récupération du compte utilisateur", err);
      this.DemandeinferieurMois = 'Erreur lors de la récupération du compte utilisateur.';
    }
  });
}




verifierDemandeDerogation(){
  if(this.id){
    this.compteUtilisateurService.getCompteUtilisateurById(this.id).subscribe({
      next :(response ) =>{
          this.clientService.getClientByCompte(response).subscribe({
            next :(leclient ) =>{
                this.demandeCarnetService.verifierDemandeDerogation(leclient.id).subscribe({  
                  next :(responn )=>{
                    if(responn==true){
                      this.DemandeDerogationAffiche='t';   
                     this.messageAffiche='';

                    }  
                  }
                })
                 
            },error :(err)=>{
  
            }
  
          })
      },error :(err)=>{
  
      }
    }
  
    )
    }
}
}




