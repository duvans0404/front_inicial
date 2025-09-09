export interface VentaI {
  id?: number;
  clienteId: number;
  clienteNombre?: string;
  fechaVenta: Date;
  total: number;
  estado: 'PENDIENTE' | 'COMPLETADA' | 'CANCELADA';
  items: VentaItemI[];
  observaciones?: string;
}

export interface VentaItemI {
  id?: number;
  productoId: number;
  productoNombre?: string;
  cantidad: number;
  precioUnitario: number;
  subtotal: number;
}
