import { Injectable } from '@angular/core';
import { ClientI } from '../models/client';
import { BehaviorSubject } from 'rxjs/internal/BehaviorSubject';

@Injectable({
  providedIn: 'root'
})
export class ClientService {
  private readonly STORAGE_KEY = 'clients_data';
  
  private clientsService = new BehaviorSubject<ClientI[]>(this.loadFromStorage());
  clients$ = this.clientsService.asObservable();

  constructor() {
    // Cargar datos del localStorage al inicializar
    this.loadFromStorage();
  }

  private loadFromStorage(): ClientI[] {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (error) {
      console.error('Error loading from localStorage:', error);
    }
    
    // Datos por defecto si no hay nada guardado
    return [
      {
        id: 1,
        name: 'John Doe',
        address: '123 Main St',
        phone: '555-1234',
        email: 'john@example.com',
        password: 'password',
        status: 'ACTIVE'
      },
      {
        id: 2,
        name: 'Jane Smith',
        address: '456 Elm St',
        phone: '555-5678',
        email: 'jane@example.com',
        password: 'password',
        status: 'INACTIVE'
      }
    ];
  }

  private saveToStorage(clients: ClientI[]): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(clients));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  }

  getClients() {
    return this.clientsService.value;
  }

  addClient(client: ClientI) {
    const clients = this.clientsService.value;
    client.id = clients.length ? Math.max(...clients.map(c => c.id ?? 0)) + 1 : 1;
    const updatedClients = [...clients, client];
    this.clientsService.next(updatedClients);
    this.saveToStorage(updatedClients);
  }

  updateClient(updatedClient: ClientI) {
    const clients = this.clientsService.value;
    const index = clients.findIndex(c => c.id === updatedClient.id);
    if (index !== -1) {
      clients[index] = updatedClient;
      this.clientsService.next([...clients]);
      this.saveToStorage(clients);
    }
  }

  deleteClient(id: number) {
    const clients = this.clientsService.value.filter(c => c.id !== id);
    this.clientsService.next(clients);
    this.saveToStorage(clients);
  }
}
