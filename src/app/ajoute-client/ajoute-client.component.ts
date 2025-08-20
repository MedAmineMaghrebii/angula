import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { ClientServiceService } from '../Services/client-service.service';
import { IdClientService } from '../Services/id-client.service';
import { AgenceServiceService } from '../Services/agence-service.service';
import { TypeIdentite } from '../models/TypeIdentite.enum';
import { TypeCompte } from '../models/TypeCompte.enum';
import { CompteBancaire } from '../models/compte-bancaire';
import { Client } from '../models/client';
import { CompteUtilisateur } from '../models/compte-utilisateur';
import { ClientId } from '../models/client-id';
import { CompteUtilisateurService } from '../Services/compte-utilisateur-service.service';
import { CompteBancaireService } from '../Services/compte-bancaire.service';
import { Router } from '@angular/router';
import { AbstractControl, ValidationErrors } from '@angular/forms';

export function ageMinimumValidator(minAge: number) {
  return (control: AbstractControl): ValidationErrors | null => {
    const birthDate = new Date(control.value);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }

    return age >= minAge ? null : { ageMinimum: true };
  };
}

@Component({
  selector: 'app-ajoute-client',
  templateUrl: './ajoute-client.component.html',
  standalone: false,
  styleUrls: ['./ajoute-client.component.css']
})
export class AjouteClientComponent implements OnInit { 
    emailExistsError: string = '';
  identiteExistsError: string = '';
  telephoneExistsError: string = '';
  agence: any;
  generatedPassword: any;
  nombre: any;
  client: string = 'client';
  email: string = '';
  mdp: string = '';
  showPassword = false;
  afficheformulaire = '55';
lacompteBancaire :any
  typeIdentites = Object.values(TypeIdentite);
  typeComptes = Object.values(TypeCompte);

  clientForm = new FormGroup({
  dateNaissance: new FormControl('', [
    Validators.required,
    ageMinimumValidator(18)
  ]),    nationalite: new FormControl('', Validators.required),
    nom: new FormControl('', [Validators.required, Validators.minLength(2)]),
    prenom: new FormControl('', [Validators.required, Validators.minLength(2)]),
    numTelephone: new FormControl('', [Validators.required,
Validators.pattern(/^\d{8}$/)
]),
    salaire: new FormControl(null, [Validators.required, Validators.min(0)]),
    sexe: new FormControl('', Validators.required),
    numeroIdentite: new FormControl(0,  [Validators.required, Validators.minLength(8), Validators.min(0)
, Validators.maxLength(8),  Validators.pattern('^[0-9]*$') // s'assurer que ce sont uniquement des chiffres
]),
    email: new FormControl('', [Validators.required, Validators.email]),
    motDePasse: new FormControl('', [Validators.required, Validators.minLength(6)]),
    typeIdentite: new FormControl(TypeIdentite.CARTE_IDENTITE_NATIONALE, Validators.required),

    comptebancarie: new FormGroup({
     ncp: new FormControl(null, [
  Validators.required,
 Validators.pattern('^[0-9]{12}$')
]),

      age: new FormControl(null, [Validators.required, Validators.min(1)]),
      chapitre: new FormControl(TypeCompte.COURANT, Validators.required),
      compteFerme: new FormControl(false),
      dateOuv: new FormControl(new Date(), Validators.required),
      devise: new FormControl('', Validators.required),
      intitule: new FormControl('', Validators.required),
      solde: new FormControl(null, [Validators.required, Validators.min(0)])
    })
  });

  constructor(
    private clientService: ClientServiceService,
    private utilisateurService: IdClientService,
    private agenceService: AgenceServiceService,
    private compteservice: CompteUtilisateurService,
    private comptebancireservie: CompteBancaireService,
    private route: Router
  ) {}

  ngOnInit(): void {
    this.utilisateurService.getCompte().subscribe({
      next: compte => {
        if (compte) {
          this.agenceService.getAgenceByCompte(compte).subscribe({
            next: agence => {this.agence = agence
              console.log(agence)
            },
            error: err => console.error("Erreur lors de la récupération de l'agence :", err)
          });
        }
      },
      error: err => console.error("Erreur lors de la récupération du compte utilisateur :", err)
    });
  }
  calculerAge(dateString: string): number {
    const dateOuv = new Date(dateString);
    const today = new Date();

    let age = today.getFullYear() - dateOuv.getFullYear();
    const monthDiff = today.getMonth() - dateOuv.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dateOuv.getDate())) {
      age--;
    }
    return age;
  }
  generatePassword(): string {
    return Math.random().toString(36).slice(-8);
  }
ajoute() {
   this.emailExistsError = '';
  this.identiteExistsError = '';
  this.telephoneExistsError = '';


  const formValues = this.clientForm.value;
  const ncp = formValues.comptebancarie!.ncp;

  this.comptebancireservie.getCompteById(ncp!).subscribe({
    next: () => {
      alert('Le numéro de compte bancaire (NCP) existe déjà.');
    },
    error: (err) => {
      if (err.status === 404) {
        this.clientService.getNombreTotalClients().subscribe({
          next: nb => {
            this.nombre = nb;

            const clientId = new ClientId(nb + 1, formValues.numeroIdentite!);
            const compteForm = formValues.comptebancarie!;
             const intitulee ='compte de'+formValues.nom
            const compteBancaire = new CompteBancaire(
              compteForm.ncp!,
              
              compteForm.chapitre!,
              compteForm.dateOuv!,
              compteForm.devise!,
              intitulee,
              compteForm.solde!
            ); 

            const generatedPassword = this.generatePassword();
            this.generatedPassword = generatedPassword;

            const compteUtilisateur = new CompteUtilisateur(
              generatedPassword,  
              formValues.email!,
              this.client    
            );

                     this.clientService.getAllClients().subscribe({
              next: clients => {
                // Vérifier chaque condition séparément

                const emailExists = clients.some(c => c.email.toLowerCase() === formValues.email!.toLowerCase());
                                const telephoneExists = clients.some(c => c.numTelephone.toLowerCase() === formValues.numTelephone!.toLowerCase());


  const identiteExists = clients.some(c => {
    if (String(c.id.numIdentite).trim() === String(formValues.numeroIdentite).trim()) {
    this.identiteExistsError = 'Un client avec ce numéro d\'identité existe déjà.';
}
      console.log('numIdentite dans client:', c.id.numIdentite); // Affiche le numIdentite du client
      console.log('numIdentite du formulaire:', formValues.numeroIdentite); // Affiche celui du formulaire
      return c.id.numIdentite === formValues.numeroIdentite; // Vérification de la correspondance exacte
    });


                if (emailExists) {
                  this.emailExistsError = 'Un client avec cet email existe déjà.';
                  this.clientForm.get('email')?.setErrors({ duplicate: true });
                }
                if (telephoneExists) {
                  this.telephoneExistsError = 'Un client avec ce numero de telephone existe déjà.';
                  this.clientForm.get('email')?.setErrors({ duplicate: true });
                }
              this.clientForm.get('numTelephone')?.setErrors({ duplicate: true });
                

                if (identiteExists || emailExists ) {
                  return; // Ne pas continuer si une des vérifications échoue
                }

                // Créer le compte bancaire d'abord
                this.comptebancireservie.ajouterCompte(compteBancaire).subscribe({
                  next: compteCree => {
                    // Associer le compte bancaire au client
                    const client = new Client(
                      new Date(formValues.dateNaissance!),
                      formValues.nationalite!,
                      formValues.nom!,
                      formValues.numTelephone!,
                                            formValues.prenom!,

                      formValues.salaire!,
                      formValues.sexe!,
                      formValues.email!,
                      formValues.typeIdentite!,
                      compteUtilisateur,
                      clientId,
                      compteCree,   // ✅ assignation directe ici
                      this.agence
                    );
                    console.log(compteCree)

                    // Ajouter le compte utilisateur
                    this.compteservice.ajouterCompteUtilisateur(compteUtilisateur).subscribe({
                      next: () => {
                        // Ajouter le client
                        this.clientService.ajouterClient(client).subscribe({
                          next: () => {
                            console.log("Client ajouté avec succès.");
                            this.showPassword = true;
                            this.email = formValues.email!;
                            this.mdp = generatedPassword;
                            this.afficheformulaire = '';
                          },
                          error: err => console.error("Erreur lors de l'ajout du client :", err)
                        });
                      },
                      error: err => console.error("Erreur lors de l'ajout du compte utilisateur :", err)
                    });
                  },
                  error: err => console.error("Erreur lors de l'ajout du compte bancaire :", err)
                });
              },
              error: err => console.error("Erreur lors de la récupération des clients :", err)
            });
          },
          error: err => console.error("Erreur lors de la récupération du nombre total de clients :", err)
        });
      }
    }
  });
}



  imprimer() {
    const printContents = document.querySelector('.container')?.innerHTML;
    const email = this.email;
    const motDePasse = this.generatedPassword;

    const contentWithCredentials = `
      <div>
        <h3>Informations de connexion</h3>
        <p>Email: ${email}</p>
        <p>Mot de passe: ${motDePasse}</p>
      </div>
      ${printContents}
    `;

    const originalContents = document.body.innerHTML;
    document.body.innerHTML = contentWithCredentials;
    window.print();
    document.body.innerHTML = originalContents;
  }
}
