import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-private-page',
  standalone: true,
  templateUrl: './private-page.component.html',
  styleUrl: './private-page.component.scss',
})
export class PrivatePageComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  cerrarSesion(): void {
    this.authService.cerrarSesion();
    void this.router.navigateByUrl('/agenda');
  }
}