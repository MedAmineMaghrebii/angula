import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ParameteresServiceService } from '../Services/parameteres-service.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-update-parameterecritere',
  standalone: false,
  templateUrl: './update-parameterecritere.component.html',
  styleUrl: './update-parameterecritere.component.css'
})
export class UpdateParameterecritereComponent {
  form!: FormGroup;
  critereId!: number;

  constructor(
    private fb: FormBuilder,
    private critereService: ParameteresServiceService ,
    private router : Router
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      chequesEnCirculation: [0, [Validators.required, Validators.min(0)]],
      classement: [0],
      cnp: [0, [Validators.required, Validators.min(0)]],
      gelJudiciaire: [false],
      oppositionFicheClientCompte: [false],
      preavisRegularises: [0, [Validators.required, Validators.min(0)]]
    });

    this.loadCritere();
  }

  loadCritere() {
    this.critereService.getAll().subscribe(data => {
      if (data.length > 0) {
        const critere = data[0];
        this.critereId = critere.id!;
        this.form.patchValue(critere);
      }
    });
  }

  onSubmit() {
    if (this.form.valid) {
      this.critereService.update(this.critereId, this.form.value).subscribe(() => {
    
      });
    }
  }
}
