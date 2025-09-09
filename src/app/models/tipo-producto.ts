export interface TipoProductoI {
  id?: number;
  nombre: string;
  descripcion: string;
  activo: boolean;
  fechaCreacion?: Date;
}
