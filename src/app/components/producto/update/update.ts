import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { ProductoService } from '../../../services/producto.service';
import { TipoProductoService } from '../../../services/tipo-producto.service';
import { ProductoI } from '../../../models/producto';
import { TipoProductoI } from '../../../models/tipo-producto';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';

@Component({
  selector: 'app-producto-update',
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, ToastModule],
  templateUrl: './update.html',
  styleUrl: './update.css',
  providers: [MessageService]
})
export class ProductoUpdate implements OnInit {
  form;
  productoId: number | null = null;
  producto: ProductoI | null = null;
  tiposProducto: TipoProductoI[] = [];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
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

    this.route.params.subscribe(params => {
      this.productoId = +params['id'];
      this.loadProducto();
    });
  }

  loadProducto() {
    if (this.productoId) {
      const productos = this.productoService.getProductos();
      this.producto = productos.find(p => p.id === this.productoId) || null;
      
      if (this.producto) {
        this.form.patchValue({
          nombre: this.producto.nombre,
          descripcion: this.producto.descripcion,
          precio: this.producto.precio,
          stock: this.producto.stock,
          tipoProductoId: this.producto.tipoProductoId.toString(),
          activo: this.producto.activo,
          imagen: this.producto.imagen
        });
      }
    }
  }

  submit() {
    if (this.form.valid && this.productoId) {
      const value = this.form.value;
      const tipoProducto = this.tiposProducto.find(t => t.id === value.tipoProductoId);
      
      const updatedProducto: ProductoI = {
        id: this.productoId,
        nombre: value.nombre ?? '',
        descripcion: value.descripcion ?? '',
        precio: Number(value.precio) ?? 0,
        stock: Number(value.stock) ?? 0,
        tipoProductoId: Number(value.tipoProductoId) ?? 0,
        tipoProductoNombre: tipoProducto?.nombre,
        activo: value.activo ?? true,
        imagen: value.imagen || 'https://via.placeholder.com/150',
        fechaCreacion: this.producto?.fechaCreacion
      };
      
      this.productoService.updateProducto(updatedProducto);
      this.messageService.add({
        severity: 'success',
        summary: 'Éxito',
        detail: 'Producto actualizado correctamente'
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
