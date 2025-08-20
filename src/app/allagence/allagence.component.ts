import { Component, OnInit } from '@angular/core';
import { Agence } from '../models/agence.model';
import { AgenceServiceService } from '../Services/agence-service.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-allagence',
  templateUrl: './allagence.component.html',
  standalone:false,
  styleUrls: ['./allagence.component.css']
})
export class AllagenceComponent implements OnInit {
  agences: Agence[] = [];

  constructor(private agenceService: AgenceServiceService, 
     private route :Router
  ) {}
p: number = 1; // Page actuelle

  ngOnInit(): void {
    this.agenceService.getAllAgences().subscribe(
      (data) => {
        this.agences = data;
        console.log('Agences chargées:', this.agences);
      },
      (error) => {
        console.error('Erreur lors du chargement des agences', error);
      }
    );
  }
  ajoute(){
  }
modifie(agence: Agence) {
  this.route.navigate(['/editagence', agence.idAgence]);  // par exemple /editagence/:id
}
}
