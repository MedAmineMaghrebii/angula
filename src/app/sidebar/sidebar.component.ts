import { Component } from '@angular/core';
import { IdClientService } from '../Services/id-client.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: false,
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent {
  isClosed = true;

  constructor(
    private idClientService: IdClientService,
    private router: Router
  ) {}

  toggleSidebar() {
    this.isClosed = !this.isClosed;
  }

  logout(event: Event) {
    event.preventDefault();
    this.idClientService.clearCompte();

    localStorage.clear();
    sessionStorage.clear();

    history.pushState(null, '', window.location.href);
    window.onpopstate = () => {
      history.go(1);
    };

    this.router.navigate(['/']);
  }
}
