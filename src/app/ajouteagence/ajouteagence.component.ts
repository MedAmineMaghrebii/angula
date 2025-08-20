import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Agence } from '../models/agence.model';
import { CompteUtilisateur } from '../models/compte-utilisateur';
import { AgenceServiceService } from '../Services/agence-service.service';
import { CompteUtilisateurService } from '../Services/compte-utilisateur-service.service';

@Component({
  selector: 'app-ajouteagence',
  templateUrl: './ajouteagence.component.html',
  standalone:false,
  styleUrls: ['./ajouteagence.component.css']
})
export class AjouteagenceComponent implements OnInit {
  agenceForm: FormGroup;
  agencesExistantes: Agence[] = [];
  emailExiste: boolean = false;
  adresseExiste: boolean = false;
  telephoneExiste: boolean = false;
  afficherFormulaire: boolean = true;
  compteCreeAffiche?: { email: string; motDePasse: string };

  constructor(
    private fb: FormBuilder,
    private agenceService: AgenceServiceService,
    private compteserv: CompteUtilisateurService,
    private router: Router
  ) {
    this.agenceForm = this.fb.group({
      nom: ['', [Validators.required, Validators.minLength(3)]],
      adresse: ['', [Validators.required, Validators.minLength(5)]],
      telephone: ['', [Validators.required, Validators.pattern(/^[0-9]{8}$/)]],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  ngOnInit(): void {
    this.loadExistingAgencies();
  }
villesTunisie: string[] = [
  'Tunis', 'Sfax', 'Sousse', 'Bizerte', 'Gabès', 'Nabeul', 'Ariana',
  'Kairouan', 'Gafsa', 'Ben Arous', 'Monastir', 'Médenine', 'Mahdia',
  'Tozeur', 'Tataouine', 'Kébili', 'Zaghouan', 'Jendouba', 'Beja', 'Kasserine',
  'Siliana', 'Kef', 'Manouba'
];

  loadExistingAgencies(): void {
    this.agenceService.getAllAgences().subscribe({
      next: (data) => {
        this.agencesExistantes = data;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des agences', err);
      }
    });
  }

  adresseExisteDeja(adresse: string): boolean {
    return this.agencesExistantes.some(a => a.adresse.toLowerCase() === adresse.toLowerCase());
  }

  emailExisteDeja(email: string): boolean {
    return this.agencesExistantes.some(a => a.email.toLowerCase() === email.toLowerCase());
  }

  telephoneExisteDeja(telephone: string): boolean {
    return this.agencesExistantes.some(a => a.telephone === telephone);
  }

  generatePassword(): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let password = '';
    for (let i = 0; i < 10; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return password;
  }

  onSubmit(): void {
    this.emailExiste = false;
    this.adresseExiste = false;
    this.telephoneExiste = false;

    if (this.agenceForm.valid) {
      const formValues = this.agenceForm.value;

      // Vérifications des doublons
      this.emailExiste = this.emailExisteDeja(formValues.email);
      this.adresseExiste = this.adresseExisteDeja(formValues.adresse);
      this.telephoneExiste = this.telephoneExisteDeja(formValues.telephone);

      if (this.emailExiste || this.adresseExiste || this.telephoneExiste) {
        return;
      }

      const generatedPassword = this.generatePassword();

      const compte: CompteUtilisateur = new CompteUtilisateur(
        generatedPassword,
        formValues.email,
        'agence'
      );

      this.compteserv.ajouterCompteUtilisateur(compte).subscribe({
        next: (compteCree) => {
          const nouvelleAgence: Agence = {
            nom: formValues.nom,
            adresse: formValues.adresse,
            telephone: formValues.telephone,
            email: formValues.email,
            compteUtilisateur: compteCree
          };

          this.agenceService.ajouterAgence(nouvelleAgence).subscribe({
            next: () => {
              this.afficherFormulaire = false;
              this.compteCreeAffiche = {
                email: formValues.email,
                motDePasse: generatedPassword
              };
            },
            error: (err) => {
              alert("Erreur lors de l'ajout de l'agence !");
              console.error(err);
            }
          });
        },
        error: (err) => {
          alert("Erreur lors de la création du compte !");
          console.error(err);
        }
      });
    } else {
      this.agenceForm.markAllAsTouched();
    }
  }





















































imprimerConfirmation() {
  const email = this.compteCreeAffiche?.email || '';
  const motDePasse = this.compteCreeAffiche?.motDePasse || '';

  // Création du contenu à imprimer avec styles simples
  const printContents = `
    <html>
      <head>
        <title>Informations de connexion</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 20px; }
          h3 { color: #333; }
          p { font-size: 14px; }
          strong { font-weight: bold; }
        </style>
      </head>
      <body>
        <h3>Informations de connexion</h3>
        <p><strong>Email :</strong> ${email}</p>
        <p><strong>Mot de passe :</strong> ${motDePasse}</p>
      </body>
    </html>
  `;

  // Création d'un iframe caché pour éviter de modifier le DOM principal
  const iframe = document.createElement('iframe');
  iframe.style.position = 'fixed';
  iframe.style.right = '0';
  iframe.style.bottom = '0';
  iframe.style.width = '0';
  iframe.style.height = '0';
  iframe.style.border = '0';
  document.body.appendChild(iframe);

  const iframeDoc = iframe.contentWindow?.document || iframe.contentDocument;
  if (iframeDoc) {
    iframeDoc.open();
    iframeDoc.write(printContents);
    iframeDoc.close();

    iframe.contentWindow?.focus();
    iframe.contentWindow?.print();

    // Suppression de l'iframe après impression
    setTimeout(() => {
      document.body.removeChild(iframe);
    }, 1000);
  }
}



  retourListeAgences(): void {
    this.router.navigate(['/allAgence']);
  }
}