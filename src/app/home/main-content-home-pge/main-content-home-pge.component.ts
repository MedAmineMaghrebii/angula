import { Component, OnInit, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { Chart, registerables } from 'chart.js';
import { ChequeserviceService } from '../../Services/chequeservice.service';
import { DemandeCarnetChequeService } from '../../Services/demande-carnet-service.service';
import { IdClientService } from '../../Services/id-client.service';
import { CompteUtilisateurService } from '../../Services/compte-utilisateur-service.service';
import { ClientServiceService } from '../../Services/client-service.service';
import { Router } from '@angular/router';

Chart.register(...registerables);

@Component({
  selector: 'app-main-content-home-pge',
  templateUrl: './main-content-home-pge.component.html',
  standalone: false,
  styleUrls: ['./main-content-home-pge.component.css']
})
export class MainContentHomePgeComponent implements OnInit, AfterViewInit {

  @ViewChild('chequeChartCanvas') chequeChartCanvas!: ElementRef<HTMLCanvasElement>;

  errorMessage: string = '';
  id :string =''
  valideMessage: string = '';
  chequeData: any = {};
  chartInstance: Chart | null = null;
  demandecarnet :any
  leclient :any

  constructor(private chequeService: ChequeserviceService ,
    private demandeCarnetService: DemandeCarnetChequeService  ,
    private idclient :IdClientService ,
private compteUtilisateurService : CompteUtilisateurService,
private clientService :ClientServiceService ,
private router :Router

  ) {}

  ngOnInit(): void {
    this.idclient.getCompte().subscribe(compte => {
      if (compte) {
        this.id = compte.email;
  
        // ✅ On récupère les infos client ici
        this.compteUtilisateurService.getCompteUtilisateurById(this.id).subscribe({
          next: (compteUtilisateur) => {
            this.clientService.getClientByCompte(compteUtilisateur).subscribe({
              next: (client) => {
                this.leclient = client
               
  
              this.demandeCarnetService.getDerniereDemande(client.id).subscribe({
                next :(demandecarnet)=>{
                  this.demandecarnet = demandecarnet
                }
              })
              }
            });
          }
        });
      }
    });
    // Charge les données des chèques
  }

navigateToScan() {
  this.router.navigate(['/scanne']);
}
  ngAfterViewInit(): void {
    // Le canvas est maintenant prêt pour l'initialisation du graphique
    if (this.chequeData && Object.keys(this.chequeData).length) {
      this.RenderChart();
    }
  }


  RenderChart() {
    const ctx = this.chequeChartCanvas.nativeElement.getContext('2d');
    if (!ctx) {
      console.error('Contexte canvas introuvable');
      return;
    }

    // Détruire l'ancien graphique si existant pour éviter doublons
    if (this.chartInstance) {
      this.chartInstance.destroy();
    }

    this.chartInstance = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['NON_SORTI', 'EMIS', 'PAYE', 'REJETE'],
        datasets: [{
          label: 'Nombre de chèques par état',
          data: [
            this.chequeData.NON_SORTI || 0,
            this.chequeData.EMIS || 0,
            this.chequeData.PAYE || 0,
            this.chequeData.REJETE || 0
          ],
          backgroundColor: [
            'rgba(255, 99, 132, 0.2)',
            'rgba(54, 162, 235, 0.2)',
            'rgba(75, 192, 192, 0.2)',
            'rgba(153, 102, 255, 0.2)'
          ],
          borderColor: [
            'rgba(255, 99, 132, 1)',
            'rgba(54, 162, 235, 1)',
            'rgba(75, 192, 192, 1)',
            'rgba(153, 102, 255, 1)'
          ],
          borderWidth: 1
        }]
      },
      options: {
        responsive: true,
        scales: {
          y: {
            beginAtZero: true
          }
        }
      }
    });
  }
  getDernierCarnetCheque(){
    
  }
  
}
