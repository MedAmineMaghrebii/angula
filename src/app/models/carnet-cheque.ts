export class CarnetCheque {
    idCarnetCheque?: number;
    dateEmission: Date;
    dateExpiration: Date;
    NombresPage: number;
    plafondParCheque: number;
  
    constructor(
      dateEmission: Date,
      dateExpiration: Date,
      nombresPage: number,
      plafondParCheque: number,
      idCarnetCheque?: number
    ) {
      this.dateEmission = dateEmission;
      this.dateExpiration = dateExpiration;
      this.NombresPage = nombresPage;
      this.plafondParCheque = plafondParCheque;
      if (idCarnetCheque !== undefined) {
        this.idCarnetCheque = idCarnetCheque;
      }
    }
  }
  