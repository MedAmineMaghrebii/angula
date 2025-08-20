import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CriteresEligibilite } from '../models/criteres-eligibilite';
import { CritereEligibiliteService } from '../Services/critere-eligibiliteservice.service';
import { ClientId } from '../models/client-id';

@Component({
  selector: 'app-updatecritere',
  templateUrl: './updatecritere.component.html',
  standalone:false,
  styleUrls: ['./updatecritere.component.css']
})
export class UpdatecritereComponent implements OnInit {
  form!: FormGroup;
  codeClient!: string;
  numIdentite!: string;
  successMessage: string = '';
  errorMessage: string = '';
codecritere: number | undefined = undefined;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private critereService: CritereEligibiliteService ,
    private    rout : Router
  ) {}

  ngOnInit(): void {
    this.codeClient = this.route.snapshot.paramMap.get('codeClient')!;
    this.numIdentite = this.route.snapshot.paramMap.get('numIdentite')!;

    this.form = this.fb.group({
      classement: [0, Validators.required],
      cnp: [0, Validators.required],
      gelJudiciaire: [false],
      oppositionFicheClientCompte: [false],
      preavisRegularises: [0, Validators.required]
    });

    const clientId: ClientId = {
      codeClient: parseInt(this.codeClient, 10),
      numIdentite: parseInt(this.numIdentite, 10)
    };
  this.critereService.getCriteresByClientId(clientId).subscribe({
    next: (data: CriteresEligibilite) => {
      this.form.patchValue(data);
      this.codecritere = data.criteresEligibilteCode; // Assure-toi que ce champ existe
    },
    error: () => {
      this.errorMessage = 'Erreur lors du chargement des données.';
    }
  });
  }

  onSubmit() {
    if (this.form.valid) {
      const criteres: CriteresEligibilite = {
        ...this.form.value,
        client: {
          codeClient: parseInt(this.codeClient, 10),
          numIdentite: parseInt(this.numIdentite, 10)
        }
      };

  

      this.critereService.modifierCriteres(this.codecritere!, criteres).subscribe({
        next: () => {
          this.rout.navigate(['/CritereEligibilite'])
        },
        error: () => {
          this.errorMessage = 'Erreur lors de la mise à jour des critères.';
        }
      });
    }
  }
}
