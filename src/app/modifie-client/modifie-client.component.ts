import { Component, OnInit } from '@angular/core';
import { ClientServiceService } from '../Services/client-service.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ClientId } from '../models/client-id';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Client } from '../models/client';
import { CompteBancaire } from '../models/compte-bancaire';

@Component({
  selector: 'app-modifie-client',
  standalone: false,
  templateUrl: './modifie-client.component.html',
  styleUrls: ['./modifie-client.component.css']
})
export class ModifieClientComponent implements OnInit {
  
    emailExistsError: string = '';
  identiteExistsError: string = '';
  telephoneExistsError: string = '';
  client: any;
  clientForm!: FormGroup;

  constructor(
    private clientserv: ClientServiceService,
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private router :Router
  ) {}

  ngOnInit(): void {
    const codeClientParam = this.route.snapshot.paramMap.get('codeClient');
    const numIdentiteParam = this.route.snapshot.paramMap.get('numIdentite');

    if (codeClientParam !== null && numIdentiteParam !== null) {
      const codeClient = Number(codeClientParam);
      const numIdentite = Number(numIdentiteParam);
      const codeid = new ClientId(codeClient, numIdentite);

      this.clientserv.getClientById(codeid).subscribe({
        next: data => {
          this.client = data;

          // Initialisation du formulaire avec les données récupérées
          this.clientForm = this.fb.group({
            nom: [data.nom, [Validators.required, Validators.minLength(2)]],
            prenom: [data.prenom, [Validators.required, Validators.minLength(2)]],
            email: [data.email, [Validators.required, Validators.email]],
            telephone: [data.numTelephone, [
              Validators.required,
              Validators.min(0),
              Validators.pattern('^[0-9]{8}$')
            ]],
            ncp: [data.compteBancaire.ncp, [ 
              Validators.required,
              Validators.min(0),
              Validators.minLength(12),
              Validators.maxLength(12)
            ]],
            salaire: [data.salaire, [
              Validators.required,
              Validators.min(0)
            ]]
          });
        },
        error: err => console.error('Erreur de récupération du client :', err)
      });
    }
  }

onSubmit(): void {
  // Reset des messages d'erreur
  this.emailExistsError = '';
  this.identiteExistsError = '';
  this.telephoneExistsError = '';

  if (this.clientForm.valid) {
    const formValues = this.clientForm.value;

    this.clientserv.getAllClients().subscribe({
      next: clients => {
        // Vérification des doublons en excluant le client actuel (via numIdentite)
        const emailExists = clients.some(c =>
          c.email.toLowerCase() === formValues.email.toLowerCase() &&
          c.id.numIdentite !== this.client.id.numIdentite
        );

        const telephoneExists = clients.some(c =>
          c.numTelephone === formValues.telephone &&
          c.id.numIdentite !== this.client.id.numIdentite
        );

        // Ici on vérifie si un autre client (pas celui en cours) a le même numéro d'identité
        const identiteExists = clients.some(c =>
          String(c.id.numIdentite).trim() === String(formValues.numeroIdentite).trim() &&
          c.id.numIdentite !== this.client.id.numIdentite
        );

        // Gestion des erreurs sur le formulaire
        if (emailExists) {
          this.emailExistsError = 'Un client avec cet email existe déjà.';
          this.clientForm.get('email')?.setErrors({ duplicate: true });
        } else {
          this.clientForm.get('email')?.setErrors(null);
        }

        if (telephoneExists) {
          this.telephoneExistsError = 'Un client avec ce numéro de téléphone existe déjà.';
          this.clientForm.get('telephone')?.setErrors({ duplicate: true });
        } else {
          this.clientForm.get('telephone')?.setErrors(null);
        }

        if (identiteExists) {
          this.identiteExistsError = 'Un client avec ce numéro d\'identité existe déjà.';
          // Tu peux aussi ajouter une erreur sur un champ si tu en as un pour le numéro d'identité dans ton formulaire
          // Ex: this.clientForm.get('numeroIdentite')?.setErrors({ duplicate: true });
        } else {
          // Si tu as un champ 'numeroIdentite' dans le formulaire, tu peux aussi clear son erreur ici
          // this.clientForm.get('numeroIdentite')?.setErrors(null);
        }

        // Si aucune erreur, on peut procéder à la modification
        if (!emailExists && !telephoneExists && !identiteExists) {
          const nvCompteBancaire = new CompteBancaire(
            this.client.compteBancaire.ncp, // inchangé
            this.client.compteBancaire.chapitre, // inchangé
            this.client.compteBancaire.dateOuv, // inchangé
            this.client.compteBancaire.devise, // inchangé
            this.client.compteBancaire.intitule, // inchangé
            this.client.compteBancaire.solde, // inchangé
          );

          const updatedClient: Client = {
            nom: formValues.nom,
            prenom: formValues.prenom,
            dateNaissance: this.client.dateNaissance,
            nationalite: this.client.nationalite,
            numTelephone: formValues.telephone,
            salaire: formValues.salaire,
            sexe: this.client.sexe,
            email: formValues.email,
            typeIdentite: this.client.typeIdentite,
            compteUtilisateur: this.client.compteUtilisateur,
            id: this.client.id,
            compteBancaire: nvCompteBancaire,
            agence: this.client.agence
          };

          this.clientserv.modifierClient(this.client.id, updatedClient).subscribe({
            next: () => {
              console.log('Client modifié avec succès');
              this.router.navigate(['/LesClients']);
            },
            error: err => {
              console.error('Erreur lors de la modification du client :', err);
            }
          });
        }
      },
      error: err => {
        console.error('Erreur lors de la récupération des clients :', err);
      }
    });
  }
}

}
