import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { ClientService } from '../../../services/client.service';
import { ClientI } from '../../../models/client';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';

@Component({
  selector: 'app-update',
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, ToastModule],
  templateUrl: './update.html',
  styleUrl: './update.css',
  providers: [MessageService]
})
export class Update implements OnInit {
  form;
  clientId: number | null = null;
  client: ClientI | null = null;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private clientService: ClientService,
    private messageService: MessageService
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      address: ['', Validators.required],
      phone: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      status: ['ACTIVE', Validators.required]
    });
  }

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.clientId = +params['id'];
      this.loadClient();
    });
  }

  loadClient() {
    if (this.clientId) {
      const clients = this.clientService.getClients();
      this.client = clients.find(c => c.id === this.clientId) || null;
      
      if (this.client) {
        this.form.patchValue({
          name: this.client.name,
          address: this.client.address,
          phone: this.client.phone,
          email: this.client.email,
          password: this.client.password,
          status: this.client.status
        });
      }
    }
  }

  submit() {
    if (this.form.valid && this.clientId) {
      const value = this.form.value;
      const updatedClient: ClientI = {
        id: this.clientId,
        name: value.name ?? '',
        address: value.address ?? '',
        phone: value.phone ?? '',
        email: value.email ?? '',
        password: value.password ?? '',
        status: value.status === 'ACTIVE' || value.status === 'INACTIVE' ? value.status : 'ACTIVE'
      };
      
      this.clientService.updateClient(updatedClient);
      this.messageService.add({
        severity: 'success',
        summary: 'Éxito',
        detail: 'Cliente actualizado correctamente'
      });
      setTimeout(() => {
        this.router.navigate(['/clients']);
      }, 1000);
    }
  }

  cancelar() {
    this.router.navigate(['/clients']);
  }
}
