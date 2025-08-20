export class DemandeCarnetCheque {

    idDemande?: number;  // optionnel car généré automatiquement
    dateDemande: string; // Utilisation de string pour les dates (format ISO: YYYY-MM-DD)
    statut: string;
  
    // Constructeur
    constructor(
      dateDemande: string,
      statut: string,
      idDemande?: number
    ) {
      this.dateDemande = dateDemande;
      this.statut = statut;
      if (idDemande) {
        this.idDemande = idDemande;
      }
    }
}
