import { Component, OnInit } from '@angular/core';
import { Client } from '../models/client';
import { ClientServiceService } from '../Services/client-service.service';
import { IdClientService } from '../Services/id-client.service';
import { AgenceServiceService } from '../Services/agence-service.service';

@Component({
  selector: 'app-les-clients',
  templateUrl: './les-clients.component.html',
  standalone:false,
  styleUrls: ['./les-clients.component.css']
})
export class LesClientsComponent implements OnInit {
  page: number = 1;

  clients: Client[] = [];
      agence:any
      searchIdentite: string = '';
      selectedClient?: Client;
      num :number=0
  constructor(private clientService: ClientServiceService,
    private idagence :IdClientService ,
    private agenceserv :AgenceServiceService
  ) {}
 
ngOnInit(): void {
  console.log('hello')
  this.idagence.getCompte().subscribe({
    next: compte => {
      if (compte) {
        this.agenceserv.getAgenceByCompte(compte).subscribe({
          next: (agence) => {
            console.log(agence,'hello')
            this.agence = agence;
            this.getClients(); // 👈 Maintenant que l'ID est prêt, on appelle getClients()
          },
          error: err => console.error("Erreur lors de la récupération de l'agence :", err)
        });
      }
    },
    error: err => console.error("Erreur lors de la récupération du compte utilisateur :", err)
  });
}
get filteredClients(): Client[] {
  if (!this.searchIdentite) {
    return this.clients;
  }
 return this.clients.filter(client =>
  client.id.numIdentite?.toString().includes(this.searchIdentite)
);

}

getClients(): void {
  this.clientService.getClientsByAgenceId(this.agence).subscribe({
    next: (data) => this.clients = data,
    error: (err) => console.error('Erreur lors du chargement des clients', err)
  });
}




  modifierClient(client: Client): void {
    console.log('Modifier client :', client);
    // Rediriger vers une page de modification ou ouvrir un formulaire (selon ton design)
  }

voirDetails(client: Client): void {
  this.clientService.getClientById(client.id).subscribe({
    next: (data) => {
      this.selectedClient = data;
      console.log('Détails client :', this.selectedClient);
    },
    error: (err) => {
      console.error('Erreur lors de la récupération du client :', err);
    }
  });
}

openModal(client: Client) {
  this.selectedClient = client;
}

closeModal() {
  this.selectedClient = undefined;
}
}
