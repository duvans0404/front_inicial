import { Component, OnInit } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TooltipModule } from 'primeng/tooltip';
import { ViewEncapsulation } from '@angular/core';
import { ClientService } from '../../../services/client.service';
import { TipoProductoService } from '../../../services/tipo-producto.service';
import { ProductoService } from '../../../services/producto.service';
import { VentaService } from '../../../services/venta.service';
import { ClientI } from '../../../models/client';
import { TipoProductoI } from '../../../models/tipo-producto';
import { ProductoI } from '../../../models/producto';
import { VentaI } from '../../../models/venta';

@Component({
  selector: 'app-aside',
  standalone: true,
  imports: [CommonModule, RouterModule, TooltipModule],
  templateUrl: './aside.html',
  styleUrl: './aside.css',
  encapsulation: ViewEncapsulation.None
})
export class Aside implements OnInit{
  items: MenuItem[]=[];
  isCollapsed = false;
  
  // Contadores dinámicos
  clientesCount = 0;
  tiposProductoCount = 0;
  productosCount = 0;
  ventasTotal = 0;

  constructor(
    private clientService: ClientService,
    private tipoProductoService: TipoProductoService,
    private productoService: ProductoService,
    private ventaService: VentaService
  ) {}

  ngOnInit(): void {
    // Suscribirse a los cambios de datos
    this.clientService.clients$.subscribe((clients: ClientI[]) => {
      this.clientesCount = clients.length;
      this.updateMenuItems();
    });

    this.tipoProductoService.tipoProductos$.subscribe((tipos: TipoProductoI[]) => {
      this.tiposProductoCount = tipos.length;
      this.updateMenuItems();
    });

    this.productoService.productos$.subscribe((productos: ProductoI[]) => {
      this.productosCount = productos.length;
      this.updateMenuItems();
    });

    this.ventaService.ventas$.subscribe((ventas: VentaI[]) => {
      this.ventasTotal = this.ventaService.getTotalVentas();
      this.updateMenuItems();
    });

    this.updateMenuItems();
  }

  updateMenuItems() {
    this.items = [
      {
        label: 'Dashboard',
        icon: 'pi pi-fw pi-home',
        routerLink: '/clients',
        badge: 'Nuevo'
      },
      {
        separator: true
      },
      {
        label: 'Gestión',
        icon: 'pi pi-fw pi-cog',
        items: [
          {
            label: 'Clientes',
            icon: 'pi pi-fw pi-users',
            routerLink: '/clients',
            badge: this.clientesCount.toString()
          },
          {
            label: 'Tipos de Producto',
            icon: 'pi pi-fw pi-qrcode',
            routerLink: '/tipo-productos',
            badge: this.tiposProductoCount.toString()
          },
          {
            label: 'Productos',
            icon: 'pi pi-fw pi-shopping-bag',
            routerLink: '/productos',
            badge: this.productosCount.toString()
          }
        ]
      },
      {
        separator: true
      },
      {
        label: 'Ventas',
        icon: 'pi pi-fw pi-shopping-cart',
        routerLink: '/ventas',
        badge: `€${this.ventasTotal.toLocaleString()}`,
        badgeClass: 'p-badge-success'
      },
      {
        separator: true
      },
      {
        label: 'Reportes',
        icon: 'pi pi-fw pi-chart-bar',
        items: [
          {
            label: 'Ventas del Mes',
            icon: 'pi pi-fw pi-calendar'
          },
          {
            label: 'Productos Más Vendidos',
            icon: 'pi pi-fw pi-star'
          },
          {
            label: 'Clientes Activos',
            icon: 'pi pi-fw pi-users'
          }
        ]
      },
      {
        separator: true
      },
      {
        label: 'Configuración',
        icon: 'pi pi-fw pi-cog',
        items: [
          {
            label: 'Perfil',
            icon: 'pi pi-fw pi-user'
          },
          {
            label: 'Configuración',
            icon: 'pi pi-fw pi-cog'
          },
          {
            label: 'Ayuda',
            icon: 'pi pi-fw pi-question-circle'
          }
        ]
      }
    ];
  }

  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
  }
}
