import { Injectable } from '@angular/core';
import { TipoProductoI } from '../models/tipo-producto';
import { BehaviorSubject } from 'rxjs/internal/BehaviorSubject';

@Injectable({
  providedIn: 'root'
})
export class TipoProductoService {
  private readonly STORAGE_KEY = 'tipo_productos_data';
  
  private tipoProductosService = new BehaviorSubject<TipoProductoI[]>(this.loadFromStorage());
  tipoProductos$ = this.tipoProductosService.asObservable();

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage(): TipoProductoI[] {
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
        nombre: 'Electrónicos',
        descripcion: 'Dispositivos electrónicos y tecnología',
        activo: true,
        fechaCreacion: new Date('2024-01-15')
      },
      {
        id: 2,
        nombre: 'Ropa',
        descripcion: 'Vestimenta y accesorios de moda',
        activo: true,
        fechaCreacion: new Date('2024-01-16')
      },
      {
        id: 3,
        nombre: 'Hogar',
        descripcion: 'Artículos para el hogar y decoración',
        activo: false,
        fechaCreacion: new Date('2024-01-17')
      }
    ];
  }

  private saveToStorage(tipoProductos: TipoProductoI[]): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(tipoProductos));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  }

  getTipoProductos() {
    return this.tipoProductosService.value;
  }

  addTipoProducto(tipoProducto: TipoProductoI) {
    const tipoProductos = this.tipoProductosService.value;
    tipoProducto.id = tipoProductos.length ? Math.max(...tipoProductos.map(tp => tp.id ?? 0)) + 1 : 1;
    tipoProducto.fechaCreacion = new Date();
    const updatedTipoProductos = [...tipoProductos, tipoProducto];
    this.tipoProductosService.next(updatedTipoProductos);
    this.saveToStorage(updatedTipoProductos);
  }

  updateTipoProducto(updatedTipoProducto: TipoProductoI) {
    const tipoProductos = this.tipoProductosService.value;
    const index = tipoProductos.findIndex(tp => tp.id === updatedTipoProducto.id);
    if (index !== -1) {
      tipoProductos[index] = updatedTipoProducto;
      this.tipoProductosService.next([...tipoProductos]);
      this.saveToStorage(tipoProductos);
    }
  }

  deleteTipoProducto(id: number) {
    const tipoProductos = this.tipoProductosService.value.filter(tp => tp.id !== id);
    this.tipoProductosService.next(tipoProductos);
    this.saveToStorage(tipoProductos);
  }
}
