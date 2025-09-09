import { Component, ViewEncapsulation } from '@angular/core';
import { TableModule } from 'primeng/table';
import { CommonModule } from '@angular/common';
import { ProductoI } from '../../../models/producto';
import { ButtonModule } from 'primeng/button';
import { Router, RouterModule } from '@angular/router';
import { ProductoService } from '../../../services/producto.service';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ConfirmationService, MessageService } from 'primeng/api';
import { TooltipModule } from 'primeng/tooltip';
import { ToastModule } from 'primeng/toast';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-producto-getall',
  imports: [TableModule, CommonModule, ButtonModule, RouterModule, ConfirmDialogModule, TooltipModule, ToastModule, FormsModule, InputTextModule],
  templateUrl: './getall.html',
  styleUrl: './getall.css',
  encapsulation: ViewEncapsulation.None,
  providers: [ConfirmationService, MessageService]
})
export class ProductoGetall {
  productos: ProductoI[] = [];
  filteredProductos: ProductoI[] = [];
  searchTerm: string = '';
  activoFilter: string = '';
  tipoFilter: string = '';
  showFilters: boolean = false;

  constructor(
    private productoService: ProductoService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService,
    private router: Router
  ) {
    this.productoService.productos$.subscribe(productos => {
      this.productos = productos;
      this.filteredProductos = productos;
    });
  }

  editProducto(id: number) {
    this.router.navigate(['/productos/edit', id]);
  }

  deleteProducto(id: number) {
    this.confirmationService.confirm({
      message: '¿Estás seguro de que quieres eliminar este producto?',
      header: 'Confirmar eliminación',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.productoService.deleteProducto(id);
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Producto eliminado correctamente'
        });
      }
    });
  }

  filterProductos() {
    this.filteredProductos = this.productos.filter(producto => {
      const matchesSearch = !this.searchTerm || 
        producto.nombre.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        producto.descripcion.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        producto.tipoProductoNombre?.toLowerCase().includes(this.searchTerm.toLowerCase());
      
      const matchesActivo = !this.activoFilter || 
        (this.activoFilter === 'true' && producto.activo) ||
        (this.activoFilter === 'false' && !producto.activo);
      
      const matchesTipo = !this.tipoFilter || producto.tipoProductoId.toString() === this.tipoFilter;
      
      return matchesSearch && matchesActivo && matchesTipo;
    });
  }

  clearFilters() {
    this.searchTerm = '';
    this.activoFilter = '';
    this.tipoFilter = '';
    this.showFilters = false;
    this.filteredProductos = this.productos;
  }

  formatPrice(price: number): string {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR'
    }).format(price);
  }
}
