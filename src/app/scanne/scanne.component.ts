import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { BarcodeFormat } from '@zxing/library'; // <= Cette ligne est importante !


@Component({
  selector: 'app-scanne',
  standalone: false,
  templateUrl: './scanne.component.html',
  styleUrl: './scanne.component.css'
})
export class ScanneComponent {
  public qrResultString: string = '';  // Cette variable contiendra le résultat du scan
  public hasError: boolean = false;  
  public BarcodeFormat = BarcodeFormat;
  // Gérer les erreurs éventuelles lors du scan

  constructor( private route :Router) {}

  // Fonction appelée lors du scan d'un QR code
  onCodeResult(resultString: string) {
    console.log('QR Code scanned:', resultString);
    this.qrResultString = resultString;
    this.hasError = false;
  
    // Extraction des données ligne par ligne
    const lines = resultString.split('\n');
  
    let idClient = '';
    let idCheque = '';
    let identite = '';
  
    lines.forEach(line => {
      if (line.includes('id:')) {
        idClient = line.split(':')[1].trim();
      } else if (line.includes('Cheque:')) {
        idCheque = line.split(':')[1].trim();
      } else if (line.includes('identite:')) {
        identite = line.split(':')[1].trim();
      }
    });
  
    console.log('ID Client:', idClient);
    console.log('ID Cheque:', idCheque);
    console.log('Identité:', identite);
  
    // Redirection avec paramètres (optionnel si tu veux les transmettre à une autre page)
    this.route.navigate(['/traiteCheque'], {
      queryParams: {
        idClient: idClient,
        idCheque: idCheque,
        identite: identite
      }
    });
  }
  

  // Si une erreur se produit, elle sera capturée ici
  onError(error: any) {
    console.error('Scanner error:', error);
    this.hasError = true;
  }
}
