import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CriteresEligibilite } from '../models/criteres-eligibilite';
import { CritereEligibiliteService } from '../Services/critere-eligibiliteservice.service';

@Component({
  selector: 'app-addcritere',
  templateUrl: './addcritere.component.html',
  standalone: false,
  styleUrls: ['./addcritere.component.css']
})
export class AddcritereComponent implements OnInit {
  form!: FormGroup;
  codeClient!: string;
  numIdentite!: string;
  successMessage: string = '';
  errorMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private critereService: CritereEligibiliteService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.codeClient = this.route.snapshot.paramMap.get('codeClient')!;
    this.numIdentite = this.route.snapshot.paramMap.get('numIdentite')!;

    this.form = this.fb.group({
  classement: [0, [Validators.required, Validators.min(0)]],
  cnp: [0, [Validators.required, Validators.min(0)]],
  gelJudiciaire: [false],
  oppositionFicheClientCompte: [false],
  preavisRegularises: [0, [Validators.required, Validators.min(0)]]
});

  }

  onSubmit() {
    if (this.form.valid) {
      const criteres = new CriteresEligibilite(
        this.form.value.classement,
        this.form.value.cnp,
        this.form.value.gelJudiciaire,
        this.form.value.oppositionFicheClientCompte,
        this.form.value.preavisRegularises,
        {
          id: {
            codeClient: this.codeClient,
            numIdentite: this.numIdentite
          }
        }
      );

      this.critereService.ajouterCriteres(criteres).subscribe({
        next: (response) => {
          console.log('Critères ajoutés avec succès :', response);
          this.successMessage = 'Les critères ont été ajoutés avec succès !';
          this.errorMessage = '';
          this.router.navigate(['/allClientHasCriterel'])

        },
        error: (error) => {
        }
      });
    }
  }
}
