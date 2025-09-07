import { Component, OnInit } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { PanelMenu } from 'primeng/panelmenu';
import { ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-aside',
  standalone: true,
  imports: [PanelMenu],
  templateUrl: './aside.html',
  styleUrl: './aside.css',
  encapsulation: ViewEncapsulation.None
})
export class Aside implements OnInit{
  items: MenuItem[]=[];


  ngOnInit(): void {
    this.items = [
      {
        label: 'Clientes',
        icon: 'pi pi-fw pi-users',
        routerLink: '/clients',
        // items: [
        //   {
        //     label: 'Crud Cliente'
        //   },
        //   {
        //     label: 'HTML 2'
        //   }
        // ]
      },
      {
        label: 'Tipo Productos',
        icon: 'pi pi-fw pi-qrcode',
        items: [
          {
            label: 'Crud Cliente'
          },
          {
            label: 'HTML 2'
          }
        ]
      },
      {
        label: 'Productos',
        icon: 'pi pi-fw pi-shopping-bag',
        items: [
          {
            label: 'Crud Producto'
          },
          {
            label: 'HTML Producto'
          }
        ]
      },
      {
        label: 'Ventas',
        icon: 'pi pi-fw pi-shopping-cart',
      }

    ];
  }
}
