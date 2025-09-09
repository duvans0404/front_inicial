export interface ProductoI {
  id?: number;
  nombre: string;
  descripcion: string;
  precio: number;
  stock: number;
  tipoProductoId: number;
  tipoProductoNombre?: string;
  activo: boolean;
  fechaCreacion?: Date;
  imagen?: string;
}
