import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { ProductoService } from '../../../services/producto.service';
import { TipoProductoService } from '../../../services/tipo-producto.service';
import { TipoProductoI } from '../../../models/tipo-producto';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';

@Component({
  selector: 'app-producto-create',
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, ToastModule],
  templateUrl: './create.html',
  styleUrl: './create.css',
  providers: [MessageService]
})
export class ProductoCreate implements OnInit {
  form;
  tiposProducto: TipoProductoI[] = [];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private productoService: ProductoService,
    private tipoProductoService: TipoProductoService,
    private messageService: MessageService
  ) {
    this.form = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      descripcion: ['', [Validators.required, Validators.minLength(10)]],
      precio: [0, [Validators.required, Validators.min(0.01)]],
      stock: [0, [Validators.required, Validators.min(0)]],
      tipoProductoId: ['', Validators.required],
      activo: [true, Validators.required],
      imagen: ['']
    });
  }

  ngOnInit() {
    this.tipoProductoService.tipoProductos$.subscribe(tipos => {
      this.tiposProducto = tipos.filter(t => t.activo);
    });
  }

  submit() {
    if (this.form.valid) {
      const value = this.form.value;
      const tipoProducto = this.tiposProducto.find(t => t.id === value.tipoProductoId);
      
      this.productoService.addProducto({
        nombre: value.nombre ?? '',
        descripcion: value.descripcion ?? '',
        precio: Number(value.precio) ?? 0,
        stock: Number(value.stock) ?? 0,
        tipoProductoId: Number(value.tipoProductoId) ?? 0,
        tipoProductoNombre: tipoProducto?.nombre,
        activo: value.activo ?? true,
        imagen: value.imagen || 'https://via.placeholder.com/150'
      });
      this.messageService.add({
        severity: 'success',
        summary: 'Éxito',
        detail: 'Producto creado correctamente'
      });
      setTimeout(() => {
        this.router.navigate(['/productos']);
      }, 1000);
    }
  }

  cancelar() {
    this.router.navigate(['/productos']);
  }
}
