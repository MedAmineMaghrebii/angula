import { Component } from '@angular/core';
import { Agence } from '../models/agence.model';
import { ActivatedRoute, Router } from '@angular/router';
import { AgenceServiceService } from '../Services/agence-service.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-update-agence',
  standalone: false,
  templateUrl: './update-agence.component.html',
  styleUrl: './update-agence.component.css'
})
export class UpdateAgenceComponent {
  agenceForm: FormGroup;
  agencesExistantes: Agence[] = [];
  currentAgenceId!: number;

  emailExiste: boolean = false;
  adresseExiste: boolean = false;
  telephoneExiste: boolean = false;

  constructor(
    private fb: FormBuilder,
    private agenceService: AgenceServiceService,
    private route: ActivatedRoute,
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
    // Récupérer l'id depuis la route
    this.currentAgenceId = +this.route.snapshot.paramMap.get('id')!;
    
    // Charger toutes les agences existantes
    this.agenceService.getAllAgences().subscribe({
      next: (data) => {
        this.agencesExistantes = data;
        this.loadAgence();
      },
      error: (err) => {
        console.error('Erreur lors du chargement des agences', err);
      }
    });
  }

  loadAgence(): void {
    // Charger l’agence à modifier
    const agence = this.agencesExistantes.find(a => a.idAgence === this.currentAgenceId);
    if (agence) {
      this.agenceForm.patchValue({
        nom: agence.nom,
        adresse: agence.adresse,
        telephone: agence.telephone,
        email: agence.email
      });
    } else {
      alert("Agence non trouvée !");
      this.router.navigate(['/allAgence']);
    }
  }

  adresseExisteDeja(adresse: string): boolean {
    return this.agencesExistantes.some(a => a.adresse.toLowerCase() === adresse.toLowerCase() && a.idAgence !== this.currentAgenceId);
  }

  emailExisteDeja(email: string): boolean {
    return this.agencesExistantes.some(a => a.email.toLowerCase() === email.toLowerCase() && a.idAgence !== this.currentAgenceId);
  }

  telephoneExisteDeja(telephone: string): boolean {
    return this.agencesExistantes.some(a => a.telephone === telephone && a.idAgence !== this.currentAgenceId);
  }

  onSubmit(): void {
    this.emailExiste = false;
    this.adresseExiste = false;
    this.telephoneExiste = false;

    if (this.agenceForm.valid) {
      const formValues = this.agenceForm.value;

      // Vérifier que les données ne sont pas déjà utilisées par une autre agence (hors celle modifiée)
      this.emailExiste = this.emailExisteDeja(formValues.email);
      this.adresseExiste = this.adresseExisteDeja(formValues.adresse);
      this.telephoneExiste = this.telephoneExisteDeja(formValues.telephone);

      if (this.emailExiste || this.adresseExiste || this.telephoneExiste) {
        return;
      }

      // Préparer l'objet Agence modifié (tu peux adapter selon ton modèle)
      const agenceModifiee: Agence = {
        idAgence: this.currentAgenceId,
        nom: formValues.nom,
        adresse: formValues.adresse,
        telephone: formValues.telephone,
        email: formValues.email,
        compteUtilisateur: null as any // tu peux gérer ce champ selon ta logique (à adapter)
      };

      // Appeler le service de mise à jour
      this.agenceService.modifierAgence(agenceModifiee).subscribe({
        next: () => {
          alert('Agence modifiée avec succès !');
          this.router.navigate(['/allAgence']);
        },
        error: (err) => {
          alert("Erreur lors de la modification de l'agence !");
          console.error(err);
        }
      });
    } else {
      this.agenceForm.markAllAsTouched();
    }
  }

}
