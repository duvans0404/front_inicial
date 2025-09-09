import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { TipoProductoService } from '../../../services/tipo-producto.service';
import { TipoProductoI } from '../../../models/tipo-producto';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';

@Component({
  selector: 'app-tipo-producto-update',
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, ToastModule],
  templateUrl: './update.html',
  styleUrl: './update.css',
  providers: [MessageService]
})
export class TipoProductoUpdate implements OnInit {
  form;
  tipoProductoId: number | null = null;
  tipoProducto: TipoProductoI | null = null;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private tipoProductoService: TipoProductoService,
    private messageService: MessageService
  ) {
    this.form = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      descripcion: ['', [Validators.required, Validators.minLength(10)]],
      activo: [true, Validators.required]
    });
  }

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.tipoProductoId = +params['id'];
      this.loadTipoProducto();
    });
  }

  loadTipoProducto() {
    if (this.tipoProductoId) {
      const tipoProductos = this.tipoProductoService.getTipoProductos();
      this.tipoProducto = tipoProductos.find(tp => tp.id === this.tipoProductoId) || null;
      
      if (this.tipoProducto) {
        this.form.patchValue({
          nombre: this.tipoProducto.nombre,
          descripcion: this.tipoProducto.descripcion,
          activo: this.tipoProducto.activo
        });
      }
    }
  }

  submit() {
    if (this.form.valid && this.tipoProductoId) {
      const value = this.form.value;
      const updatedTipoProducto: TipoProductoI = {
        id: this.tipoProductoId,
        nombre: value.nombre ?? '',
        descripcion: value.descripcion ?? '',
        activo: value.activo ?? true,
        fechaCreacion: this.tipoProducto?.fechaCreacion
      };
      
      this.tipoProductoService.updateTipoProducto(updatedTipoProducto);
      this.messageService.add({
        severity: 'success',
        summary: 'Éxito',
        detail: 'Tipo de producto actualizado correctamente'
      });
      setTimeout(() => {
        this.router.navigate(['/tipo-productos']);
      }, 1000);
    }
  }

  cancelar() {
    this.router.navigate(['/tipo-productos']);
  }
}
