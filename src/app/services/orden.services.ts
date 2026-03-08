import { Injectable } from '@angular/core';
import { OrdenProduccion } from '../models/orden-producccion.models';

@Injectable({
  providedIn: 'root',
})
export class OrdenService {
  orden = new OrdenProduccion(1, 'tornillo hexagonal', 300, 500, false);

  getOrden(): OrdenProduccion {
    return this.orden;
  }

  iniciarOrden(): void {
    this.orden.iniciar();
  }

  finalizarOrden(): void {
    this.orden.finalizar();
  }
}
