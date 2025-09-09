import { Component, ViewEncapsulation } from '@angular/core';
import { TableModule } from 'primeng/table';
import { CommonModule } from '@angular/common';
import { TipoProductoI } from '../../../models/tipo-producto';
import { ButtonModule } from 'primeng/button';
import { Router, RouterModule } from '@angular/router';
import { TipoProductoService } from '../../../services/tipo-producto.service';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ConfirmationService, MessageService } from 'primeng/api';
import { TooltipModule } from 'primeng/tooltip';
import { ToastModule } from 'primeng/toast';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-tipo-producto-getall',
  imports: [TableModule, CommonModule, ButtonModule, RouterModule, ConfirmDialogModule, TooltipModule, ToastModule, FormsModule, InputTextModule],
  templateUrl: './getall.html',
  styleUrl: './getall.css',
  encapsulation: ViewEncapsulation.None,
  providers: [ConfirmationService, MessageService]
})
export class TipoProductoGetall {
  tipoProductos: TipoProductoI[] = [];
  filteredTipoProductos: TipoProductoI[] = [];
  searchTerm: string = '';
  activoFilter: string = '';
  showFilters: boolean = false;

  constructor(
    private tipoProductoService: TipoProductoService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService,
    private router: Router
  ) {
    this.tipoProductoService.tipoProductos$.subscribe(tipoProductos => {
      this.tipoProductos = tipoProductos;
      this.filteredTipoProductos = tipoProductos;
    });
  }

  editTipoProducto(id: number) {
    this.router.navigate(['/tipo-productos/edit', id]);
  }

  deleteTipoProducto(id: number) {
    this.confirmationService.confirm({
      message: '¿Estás seguro de que quieres eliminar este tipo de producto?',
      header: 'Confirmar eliminación',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.tipoProductoService.deleteTipoProducto(id);
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Tipo de producto eliminado correctamente'
        });
      }
    });
  }

  filterTipoProductos() {
    this.filteredTipoProductos = this.tipoProductos.filter(tipoProducto => {
      const matchesSearch = !this.searchTerm || 
        tipoProducto.nombre.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        tipoProducto.descripcion.toLowerCase().includes(this.searchTerm.toLowerCase());
      
      const matchesActivo = !this.activoFilter || 
        (this.activoFilter === 'true' && tipoProducto.activo) ||
        (this.activoFilter === 'false' && !tipoProducto.activo);
      
      return matchesSearch && matchesActivo;
    });
  }

  clearFilters() {
    this.searchTerm = '';
    this.activoFilter = '';
    this.showFilters = false;
    this.filteredTipoProductos = this.tipoProductos;
  }
}
