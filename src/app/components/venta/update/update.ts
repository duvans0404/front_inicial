import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { VentaService } from '../../../services/venta.service';
import { VentaI } from '../../../models/venta';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';

@Component({
  selector: 'app-venta-update',
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, ToastModule],
  templateUrl: './update.html',
  styleUrl: './update.css',
  providers: [MessageService]
})
export class VentaUpdate implements OnInit {
  form;
  ventaId: number | null = null;
  venta: VentaI | null = null;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private ventaService: VentaService,
    private messageService: MessageService
  ) {
    this.form = this.fb.group({
      estado: ['', Validators.required],
      observaciones: ['']
    });
  }

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.ventaId = +params['id'];
      this.loadVenta();
    });
  }

  loadVenta() {
    if (this.ventaId) {
      const ventas = this.ventaService.getVentas();
      this.venta = ventas.find(v => v.id === this.ventaId) || null;
      
      if (this.venta) {
        this.form.patchValue({
          estado: this.venta.estado,
          observaciones: this.venta.observaciones
        });
      }
    }
  }

  submit() {
    if (this.form.valid && this.ventaId && this.venta) {
      const value = this.form.value;
      
      const updatedVenta: VentaI = {
        ...this.venta,
        estado: (value.estado as 'PENDIENTE' | 'COMPLETADA' | 'CANCELADA') || 'PENDIENTE',
        observaciones: value.observaciones || undefined
      };
      
      this.ventaService.updateVenta(updatedVenta);
      this.messageService.add({
        severity: 'success',
        summary: 'Éxito',
        detail: 'Venta actualizada correctamente'
      });
      setTimeout(() => {
        this.router.navigate(['/ventas']);
      }, 1000);
    }
  }

  cancelar() {
    this.router.navigate(['/ventas']);
  }
}
