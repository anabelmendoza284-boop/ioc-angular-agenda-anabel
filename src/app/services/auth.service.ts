import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly sesionActiva = signal(false);
  readonly autenticado = this.sesionActiva.asReadonly();

  iniciarSesion(usuario: string, contrasena: string): boolean {
    const credencialesCorrectas =
      usuario.trim() === 'alumna' && contrasena === 'agenda123';

    this.sesionActiva.set(credencialesCorrectas);
    return credencialesCorrectas;
  }

  cerrarSesion(): void {
    this.sesionActiva.set(false);
  }
}