import { Component, ViewEncapsulation } from '@angular/core';
import { TableModule } from 'primeng/table';
import { CommonModule } from '@angular/common';
import { ClientI } from '../../../models/client';
import { ButtonModule } from 'primeng/button';
import { Router, RouterModule } from '@angular/router';
import { ClientService } from '../../../services/client.service';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ConfirmationService, MessageService } from 'primeng/api';
import { TooltipModule } from 'primeng/tooltip';
import { ToastModule } from 'primeng/toast';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-getall',
  imports: [TableModule, CommonModule, ButtonModule, RouterModule, ConfirmDialogModule, TooltipModule, ToastModule, FormsModule, InputTextModule],
  templateUrl: './getall.html',
  styleUrl: './getall.css',
  encapsulation: ViewEncapsulation.None,
  providers: [ConfirmationService, MessageService]
})
export class Getall {
  clients: ClientI[] = [];
  filteredClients: ClientI[] = [];
  searchTerm: string = '';
  statusFilter: string = '';
  showFilters: boolean = false;

  constructor(
    private clientService: ClientService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService,
    private router: Router
  ) {
    this.clientService.clients$.subscribe(clients => {
      this.clients = clients;
      this.filteredClients = clients;
    });
  }

  editClient(id: number) {
    this.router.navigate(['/clients/edit', id]);
  }

  deleteClient(id: number) {
    this.confirmationService.confirm({
      message: '¿Estás seguro de que quieres eliminar este cliente?',
      header: 'Confirmar eliminación',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.clientService.deleteClient(id);
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Cliente eliminado correctamente'
        });
      }
    });
  }

  filterClients() {
    this.filteredClients = this.clients.filter(client => {
      const matchesSearch = !this.searchTerm || 
        client.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        client.email.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        client.phone.includes(this.searchTerm);
      
      const matchesStatus = !this.statusFilter || client.status === this.statusFilter;
      
      return matchesSearch && matchesStatus;
    });
  }

  clearFilters() {
    this.searchTerm = '';
    this.statusFilter = '';
    this.showFilters = false;
    this.filteredClients = this.clients;
  }
}
