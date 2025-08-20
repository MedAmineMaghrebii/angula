import { Component } from '@angular/core';
import { ParameteresCritereEligibilite } from '../parameteres-critere-eligibilite';
import { ParameteresServiceService } from '../Services/parameteres-service.service';

@Component({
  selector: 'app-lecritere',
  standalone: false,
  templateUrl: './lecritere.component.html',
  styleUrl: './lecritere.component.css'
})
export class LecritereComponent {
 parametres: ParameteresCritereEligibilite[] = [];

  constructor(private paramService: ParameteresServiceService) {}

  ngOnInit(): void {
    this.paramService.getAll().subscribe({
      next: (data) => {
        this.parametres = data;
      },
      error: (err) => {
        console.error('Erreur de récupération des paramètres :', err);
      }
    });
  }
}
