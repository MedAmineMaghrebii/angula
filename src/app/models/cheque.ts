import { EtatCheque } from './etat-cheque.enum';  // Assure-toi d'importer l'Enum

export class Cheque {
  numero: string;
  montant: number;
  dateEmission: Date;
  carnetChequeId: number;
  qrCodeImage: string;
  etat: EtatCheque;  // Nouvelle propriété pour l'état du chèque

  constructor(
    numero: string,
    montant: number,
    dateEmission: string | Date,
    carnetChequeId: number,
    qrCodeImage: string,
    etat: EtatCheque = EtatCheque.NON_SORTI  // Valeur par défaut
  ) {
    this.numero = numero;
    this.montant = montant;
    
    // Conversion de la date en objet Date si elle est passée sous forme de chaîne
    this.dateEmission = typeof dateEmission === 'string' ? new Date(dateEmission) : dateEmission;
    
    this.carnetChequeId = carnetChequeId;
    this.qrCodeImage = qrCodeImage;
    this.etat = etat;  // Initialisation de l'état
  }
}