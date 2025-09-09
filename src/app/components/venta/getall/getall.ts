import { Component, ViewEncapsulation } from '@angular/core';
import { TableModule } from 'primeng/table';
import { CommonModule } from '@angular/common';
import { VentaI } from '../../../models/venta';
import { ButtonModule } from 'primeng/button';
import { Router, RouterModule } from '@angular/router';
import { VentaService } from '../../../services/venta.service';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ConfirmationService, MessageService } from 'primeng/api';
import { TooltipModule } from 'primeng/tooltip';
import { ToastModule } from 'primeng/toast';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-venta-getall',
  imports: [TableModule, CommonModule, ButtonModule, RouterModule, ConfirmDialogModule, TooltipModule, ToastModule, FormsModule, InputTextModule],
  templateUrl: './getall.html',
  styleUrl: './getall.css',
  encapsulation: ViewEncapsulation.None,
  providers: [ConfirmationService, MessageService]
})
export class VentaGetall {
  ventas: VentaI[] = [];
  filteredVentas: VentaI[] = [];
  searchTerm: string = '';
  estadoFilter: string = '';
  showFilters: boolean = false;
  estadisticas: any = {};

  constructor(
    private ventaService: VentaService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService,
    private router: Router
  ) {
    this.ventaService.ventas$.subscribe(ventas => {
      this.ventas = ventas;
      this.filteredVentas = ventas;
      this.estadisticas = this.ventaService.getEstadisticas();
    });
  }

  editVenta(id: number) {
    this.router.navigate(['/ventas/edit', id]);
  }

  deleteVenta(id: number) {
    this.confirmationService.confirm({
      message: '¿Estás seguro de que quieres eliminar esta venta?',
      header: 'Confirmar eliminación',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.ventaService.deleteVenta(id);
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Venta eliminada correctamente'
        });
      }
    });
  }

  filterVentas() {
    this.filteredVentas = this.ventas.filter(venta => {
      const matchesSearch = !this.searchTerm || 
        venta.clienteNombre?.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        venta.id?.toString().includes(this.searchTerm);
      
      const matchesEstado = !this.estadoFilter || venta.estado === this.estadoFilter;
      
      return matchesSearch && matchesEstado;
    });
  }

  clearFilters() {
    this.searchTerm = '';
    this.estadoFilter = '';
    this.showFilters = false;
    this.filteredVentas = this.ventas;
  }

  formatPrice(price: number): string {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR'
    }).format(price);
  }

  getEstadoClass(estado: string): string {
    switch (estado) {
      case 'COMPLETADA':
        return 'bg-green-100 text-green-800';
      case 'PENDIENTE':
        return 'bg-yellow-100 text-yellow-800';
      case 'CANCELADA':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  }

  getEstadoIcon(estado: string): string {
    switch (estado) {
      case 'COMPLETADA':
        return 'pi-check-circle';
      case 'PENDIENTE':
        return 'pi-clock';
      case 'CANCELADA':
        return 'pi-times-circle';
      default:
        return 'pi-question-circle';
    }
  }
}
