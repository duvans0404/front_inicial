import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators, FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { VentaService } from '../../../services/venta.service';
import { ClientService } from '../../../services/client.service';
import { ProductoService } from '../../../services/producto.service';
import { ClientI } from '../../../models/client';
import { ProductoI } from '../../../models/producto';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';

@Component({
  selector: 'app-venta-create',
  imports: [CommonModule, ReactiveFormsModule, FormsModule, ButtonModule, InputTextModule, ToastModule],
  templateUrl: './create.html',
  styleUrl: './create.css',
  providers: [MessageService]
})
export class VentaCreate implements OnInit {
  form;
  clientes: ClientI[] = [];
  productos: ProductoI[] = [];
  selectedProductos: any[] = [];
  totalVenta = 0;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private ventaService: VentaService,
    private clientService: ClientService,
    private productoService: ProductoService,
    private messageService: MessageService
  ) {
    this.form = this.fb.group({
      clienteId: ['', Validators.required],
      estado: ['PENDIENTE', Validators.required],
      observaciones: ['']
    });
  }

  ngOnInit() {
    this.clientService.clients$.subscribe(clientes => {
      this.clientes = clientes.filter(c => c.status === 'ACTIVE');
    });

    this.productoService.productos$.subscribe(productos => {
      this.productos = productos.filter(p => p.activo);
    });
  }

  addProducto() {
    this.selectedProductos.push({
      productoId: '',
      cantidad: 1,
      precioUnitario: 0,
      subtotal: 0
    });
  }

  removeProducto(index: number) {
    this.selectedProductos.splice(index, 1);
    this.calculateTotal();
  }

  onProductoChange(index: number) {
    const selectedProducto = this.selectedProductos[index];
    const productoId = Number(selectedProducto.productoId);
    
    if (productoId && !isNaN(productoId)) {
      const producto = this.productos.find(p => p.id === productoId);
      
      if (producto) {
        selectedProducto.precioUnitario = producto.precio;
        selectedProducto.subtotal = selectedProducto.cantidad * selectedProducto.precioUnitario;
        this.calculateTotal();
      }
    } else {
      // Reset values if no valid product selected
      selectedProducto.precioUnitario = 0;
      selectedProducto.subtotal = 0;
      this.calculateTotal();
    }
  }

  onCantidadChange(index: number) {
    const selectedProducto = this.selectedProductos[index];
    const cantidad = Number(selectedProducto.cantidad) || 0;
    selectedProducto.cantidad = cantidad;
    selectedProducto.subtotal = cantidad * selectedProducto.precioUnitario;
    this.calculateTotal();
  }

  calculateTotal() {
    this.totalVenta = this.selectedProductos.reduce((total, item) => total + item.subtotal, 0);
  }

  submit() {
    if (this.form.valid && this.selectedProductos.length > 0) {
      const value = this.form.value;
      const cliente = this.clientes.find(c => c.id === Number(value.clienteId));
      
      const venta = {
        clienteId: Number(value.clienteId) || 0,
        clienteNombre: cliente?.name || '',
        fechaVenta: new Date(),
        total: this.totalVenta,
        estado: (value.estado as 'PENDIENTE' | 'COMPLETADA' | 'CANCELADA') || 'PENDIENTE',
        items: this.selectedProductos.map((item, index) => {
          const producto = this.productos.find(p => p.id === Number(item.productoId));
          return {
            id: index + 1,
            productoId: Number(item.productoId) || 0,
            productoNombre: producto?.nombre || '',
            cantidad: Number(item.cantidad) || 0,
            precioUnitario: Number(item.precioUnitario) || 0,
            subtotal: Number(item.subtotal) || 0
          };
        }),
        observaciones: value.observaciones || ''
      };
      
      this.ventaService.addVenta(venta);
      this.messageService.add({
        severity: 'success',
        summary: 'Éxito',
        detail: 'Venta creada correctamente'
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
