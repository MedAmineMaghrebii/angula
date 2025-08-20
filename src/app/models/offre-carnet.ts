export class OffreCarnet {
    idOffre?: number;
    nombreCheques: number;
    plafondParFeuille: number;
    plafondTotal: number;
    dureeValiditeMois: number;
  
    constructor(
      nombreCheques: number,
      plafondParFeuille: number,
      plafondTotal: number,
      dureeValiditeMois: number,
      idOffre?: number
    ) {
      this.nombreCheques = nombreCheques;
      this.plafondParFeuille = plafondParFeuille;
      this.plafondTotal = plafondTotal;
      this.dureeValiditeMois = dureeValiditeMois;
      if (idOffre) {
        this.idOffre = idOffre;
      }
    }
  }
  