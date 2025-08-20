import { Client } from "./client";
import { StatutDerogation } from "./StatutDerogation.enum";
export class DemandeDerogation {
    idDerogation?: number;  // optionnel car généré automatiquement
    raison: string;
    statutDerogation: StatutDerogation; 
    client : Client ;// Utilisation de string pour représenter l'énumération en Angular
    datecreation :Date ;

  
    // Constructeur
    constructor(raison: string, statutDerogation: StatutDerogation ,client : Client, datecreation:Date,idDerogation?: number) {
      this.raison = raison;
      this.statutDerogation = statutDerogation;
      this.client=client ;
      this.datecreation=datecreation;
      if (idDerogation) {
        this.idDerogation = idDerogation;
      }
    }
}
