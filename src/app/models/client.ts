// client.model.ts
import { Agence } from "./agence.model";
import { ClientId } from "./client-id";
import { CompteBancaire } from "./compte-bancaire";
import { CompteUtilisateur } from "./compte-utilisateur";
import { TypeIdentite } from "./TypeIdentite.enum";

// Déclaration de la classe avec un constructeur.
export class Client {
  id: ClientId;
  dateNaissance: Date;
  nationalite: string;
  nom: string;
  numTelephone: string;
  prenom: string;
  salaire: number;
  sexe: string;
  email: string; // ✅ Champ ajouté ici
  typeIdentite: TypeIdentite;
  compteUtilisateur: CompteUtilisateur;
  compteBancaire: CompteBancaire;
  agence: Agence;

  constructor(
    dateNaissance: Date,
    nationalite: string,
    nom: string,
    numTelephone: string,
    prenom: string,
    salaire: number,
    sexe: string,
    email: string, // ✅ Ajouté dans le constructeur
    typeIdentite: TypeIdentite,
    compteUtilisateur: CompteUtilisateur,
    id: ClientId,
    CompteBancaire: CompteBancaire,
    agence: Agence
  ) {
    this.dateNaissance = dateNaissance;
    this.nationalite = nationalite;
    this.nom = nom;
    this.numTelephone = numTelephone;
    this.prenom = prenom;
    this.salaire = salaire; 
    this.sexe = sexe;
    this.email = email;
    this.typeIdentite = typeIdentite;
    this.compteUtilisateur = compteUtilisateur;
    this.id = id;
    this.compteBancaire = CompteBancaire;
    this.agence = agence;
  }
}
