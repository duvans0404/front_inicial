import { Injectable } from '@angular/core';
import { ProductoI } from '../models/producto';
import { TipoProductoI } from '../models/tipo-producto';
import { BehaviorSubject } from 'rxjs/internal/BehaviorSubject';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  private readonly STORAGE_KEY = 'productos_data';
  
  private productosService = new BehaviorSubject<ProductoI[]>(this.loadFromStorage());
  productos$ = this.productosService.asObservable();

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage(): ProductoI[] {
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
        nombre: 'iPhone 15',
        descripcion: 'Smartphone de última generación con cámara profesional',
        precio: 999.99,
        stock: 50,
        tipoProductoId: 1,
        tipoProductoNombre: 'Electrónicos',
        activo: true,
        fechaCreacion: new Date('2024-01-15'),
        imagen: 'https://via.placeholder.com/150'
      },
      {
        id: 2,
        nombre: 'Camiseta Básica',
        descripcion: 'Camiseta de algodón 100% en colores variados',
        precio: 19.99,
        stock: 200,
        tipoProductoId: 2,
        tipoProductoNombre: 'Ropa',
        activo: true,
        fechaCreacion: new Date('2024-01-16'),
        imagen: 'https://via.placeholder.com/150'
      },
      {
        id: 3,
        nombre: 'Sofá Moderno',
        descripcion: 'Sofá de 3 plazas en tela gris, perfecto para sala',
        precio: 599.99,
        stock: 5,
        tipoProductoId: 3,
        tipoProductoNombre: 'Hogar',
        activo: false,
        fechaCreacion: new Date('2024-01-17'),
        imagen: 'https://via.placeholder.com/150'
      }
    ];
  }

  private saveToStorage(productos: ProductoI[]): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(productos));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  }

  getProductos() {
    return this.productosService.value;
  }

  addProducto(producto: ProductoI) {
    const productos = this.productosService.value;
    producto.id = productos.length ? Math.max(...productos.map(p => p.id ?? 0)) + 1 : 1;
    producto.fechaCreacion = new Date();
    const updatedProductos = [...productos, producto];
    this.productosService.next(updatedProductos);
    this.saveToStorage(updatedProductos);
  }

  updateProducto(updatedProducto: ProductoI) {
    const productos = this.productosService.value;
    const index = productos.findIndex(p => p.id === updatedProducto.id);
    if (index !== -1) {
      productos[index] = updatedProducto;
      this.productosService.next([...productos]);
      this.saveToStorage(productos);
    }
  }

  deleteProducto(id: number) {
    const productos = this.productosService.value.filter(p => p.id !== id);
    this.productosService.next(productos);
    this.saveToStorage(productos);
  }

  // Método para obtener productos por tipo
  getProductosByTipo(tipoProductoId: number): ProductoI[] {
    return this.productosService.value.filter(p => p.tipoProductoId === tipoProductoId);
  }

  // Método para actualizar stock
  updateStock(productoId: number, cantidad: number) {
    const productos = this.productosService.value;
    const index = productos.findIndex(p => p.id === productoId);
    if (index !== -1) {
      productos[index].stock = Math.max(0, productos[index].stock + cantidad);
      this.productosService.next([...productos]);
      this.saveToStorage(productos);
    }
  }
}
