import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AccueilComponent } from './accueil/accueil.component';
import { ReactiveFormsModule } from '@angular/forms';
import { SidebarComponent } from './sidebar/sidebar.component';
import { HomePgeComponent } from './home/home-pge/home-pge.component';
import { MainContentHomePgeComponent } from './home/main-content-home-pge/main-content-home-pge.component';
import { RouterModule } from '@angular/router';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { MaindemandeComponent } from './demande/maindemande/maindemande.component';
import { FormsModule } from '@angular/forms';  // Importation de FormsModule
import { NgxPaginationModule } from 'ngx-pagination';


import { MainDerogaComponent } from './DemandeDerogatiom/main-deroga/main-deroga.component';
import { TraiteDemandeComponent } from './agence/traite-demande/traite-demande.component';
import { SideBarAgenceComponent } from './side-bar-agence/side-bar-agence.component';
import { TraitementDemandeDerogationComponent } from './traitement-demande-derogation/traitement-demande-derogation.component';
import { LesDemandeDerogationComponent } from './les-demande-derogation/les-demande-derogation.component';
import { QrcodelComponent } from './qrcodel/qrcodel.component';
import { ScanneComponent } from './scanne/scanne.component';
import { ZXingScannerModule } from '@zxing/ngx-scanner';
import { VerifierOtpComponent } from './verifier-otp/verifier-otp.component';
import { EtatChequeComponent } from './etat-cheque/etat-cheque.component';
import { FooterComponent } from './footer/footer.component';
import { CritereEligibiliteComponent } from './critere-eligibilite/critere-eligibilite.component';
import { UpdatecritereEligibiliteComponent } from './updatecritere-eligibilite/updatecritere-eligibilite.component';
import { GererClientComponent } from './gerer-client/gerer-client.component';
import { LaValidationChequeComponent } from './la-validation-cheque/la-validation-cheque.component';  // Correctement écrit avec majuscule
import { LeTraiteChequeComponent } from './le-traite-cheque/le-traite-cheque.component';
import { ChatbotComponent } from './chatbot/chatbot.component';  
import { AjouteClientComponent } from './ajoute-client/ajoute-client.component';
import { MotdePasseClientComponent } from './motde-passe-client/motde-passe-client.component';
import { LoaderComponent } from './loader/loader.component';
import { LesClientsComponent } from './les-clients/les-clients.component';
import { ModifieClientComponent } from './modifie-client/modifie-client.component';
import { AllagenceComponent } from './allagence/allagence.component';
import { AjouteagenceComponent } from './ajouteagence/ajouteagence.component';
import { UpdateAgenceComponent } from './update-agence/update-agence.component';
import { UpdateParameterecritereComponent } from './update-parameterecritere/update-parameterecritere.component';
import { LecritereComponent } from './lecritere/lecritere.component';
import { AjoutecriterelComponent } from './toutlesclientamodifeetajoute/ajoutecriterel.component';
import { AddcritereComponent } from './addcritere/addcritere.component';
import { UpdatecritereComponent } from './updatecritere/updatecritere.component';
import { LesreservationComponent } from './lesreservation/lesreservation.component';
import { TraitemenetchequeagenceComponent } from './traitemenetchequeagence/traitemenetchequeagence.component';
import { SidebaradminComponent } from './sidebaradmin/sidebaradmin.component';
import { PasswordComponent } from './password/password.component';
import { NotificationComponent } from './notification/notification.component';
import { AlldemandelaComponent } from './alldemandela/alldemandela.component';
import { LesdemandeladerogationComponent } from './lesdemandeladerogation/lesdemandeladerogation.component';
import { PagenotfounfComponent } from './pagenotfounf/pagenotfounf.component';    







@NgModule({
  declarations: [
    AppComponent,
    AccueilComponent,
    SidebarComponent,
    MainContentHomePgeComponent,
    MaindemandeComponent,
    MainDerogaComponent,  
    TraiteDemandeComponent,
    SideBarAgenceComponent,
    TraitementDemandeDerogationComponent,
    LeTraiteChequeComponent,
    LesDemandeDerogationComponent,
    QrcodelComponent,
    ScanneComponent,
    
    VerifierOtpComponent,
    EtatChequeComponent,
    FooterComponent,
    CritereEligibiliteComponent,
    UpdatecritereEligibiliteComponent,
    GererClientComponent,
    LaValidationChequeComponent,
    ChatbotComponent,
    AjouteClientComponent,
    MotdePasseClientComponent,  
    LoaderComponent,
    LesClientsComponent,
    ModifieClientComponent,
    AllagenceComponent,
    AjouteagenceComponent,
    UpdateAgenceComponent,
    UpdateParameterecritereComponent,
    LecritereComponent,
    AjoutecriterelComponent,
    AddcritereComponent,
    UpdatecritereComponent,
    LesreservationComponent,
    TraitemenetchequeagenceComponent,
    SidebaradminComponent,
    PasswordComponent,
    NotificationComponent,
    AlldemandelaComponent,
    LesdemandeladerogationComponent,
    PagenotfounfComponent
  
  ],
  imports: [
    BrowserModule,
    AppRoutingModule, 
    ReactiveFormsModule,
        NgxPaginationModule,

    RouterModule ,
    ZXingScannerModule  ,
    FormsModule  // Ajout de FormsModule ici

    

    // HttpClientModule is no longer needed
  ],
  providers: [
    provideHttpClient(withFetch()), // Provide HttpClient with the fetch strategy
    provideClientHydration(withEventReplay()) // Optional: for event replay in hydration
  ],
  bootstrap: [AppComponent]
})  
export class AppModule { }
