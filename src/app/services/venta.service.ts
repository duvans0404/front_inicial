import { Injectable } from '@angular/core';
import { VentaI, VentaItemI } from '../models/venta';
import { BehaviorSubject } from 'rxjs/internal/BehaviorSubject';

@Injectable({
  providedIn: 'root'
})
export class VentaService {
  private readonly STORAGE_KEY = 'ventas_data';
  
  private ventasService = new BehaviorSubject<VentaI[]>(this.loadFromStorage());
  ventas$ = this.ventasService.asObservable();

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage(): VentaI[] {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (error) {
      console.error('Error loading from localStorage:', error);
    }
    
    // Datos por defecto
    return [
      {
        id: 1,
        clienteId: 1,
        clienteNombre: 'John Doe',
        fechaVenta: new Date('2024-01-20'),
        total: 1019.98,
        estado: 'COMPLETADA',
        items: [
          {
            id: 1,
            productoId: 1,
            productoNombre: 'iPhone 15',
            cantidad: 1,
            precioUnitario: 999.99,
            subtotal: 999.99
          },
          {
            id: 2,
            productoId: 2,
            productoNombre: 'Camiseta Básica',
            cantidad: 1,
            precioUnitario: 19.99,
            subtotal: 19.99
          }
        ],
        observaciones: 'Venta realizada en tienda física'
      },
      {
        id: 2,
        clienteId: 2,
        clienteNombre: 'Jane Smith',
        fechaVenta: new Date('2024-01-21'),
        total: 39.98,
        estado: 'PENDIENTE',
        items: [
          {
            id: 3,
            productoId: 2,
            productoNombre: 'Camiseta Básica',
            cantidad: 2,
            precioUnitario: 19.99,
            subtotal: 39.98
          }
        ],
        observaciones: 'Pendiente de pago'
      }
    ];
  }

  private saveToStorage(ventas: VentaI[]): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(ventas));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  }

  getVentas() {
    return this.ventasService.value;
  }

  addVenta(venta: VentaI) {
    const ventas = this.ventasService.value;
    venta.id = ventas.length ? Math.max(...ventas.map(v => v.id ?? 0)) + 1 : 1;
    venta.fechaVenta = new Date();
    const updatedVentas = [...ventas, venta];
    this.ventasService.next(updatedVentas);
    this.saveToStorage(updatedVentas);
  }

  updateVenta(updatedVenta: VentaI) {
    const ventas = this.ventasService.value;
    const index = ventas.findIndex(v => v.id === updatedVenta.id);
    if (index !== -1) {
      ventas[index] = updatedVenta;
      this.ventasService.next([...ventas]);
      this.saveToStorage(ventas);
    }
  }

  deleteVenta(id: number) {
    const ventas = this.ventasService.value.filter(v => v.id !== id);
    this.ventasService.next(ventas);
    this.saveToStorage(ventas);
  }

  // Método para obtener ventas por cliente
  getVentasByCliente(clienteId: number): VentaI[] {
    return this.ventasService.value.filter(v => v.clienteId === clienteId);
  }

  // Método para calcular total de ventas
  getTotalVentas(): number {
    return this.ventasService.value
      .filter(v => v.estado === 'COMPLETADA')
      .reduce((total, venta) => total + venta.total, 0);
  }

  // Método para obtener estadísticas
  getEstadisticas() {
    const ventas = this.ventasService.value;
    const completadas = ventas.filter(v => v.estado === 'COMPLETADA');
    const pendientes = ventas.filter(v => v.estado === 'PENDIENTE');
    const canceladas = ventas.filter(v => v.estado === 'CANCELADA');
    
    return {
      total: ventas.length,
      completadas: completadas.length,
      pendientes: pendientes.length,
      canceladas: canceladas.length,
      totalVentas: completadas.reduce((total, v) => total + v.total, 0)
    };
  }
}
