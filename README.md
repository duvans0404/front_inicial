# Sistema de Gestión de Ventas - Frontend

Este es un sistema completo de gestión de ventas desarrollado con Angular 20.1.6. El sistema permite gestionar clientes, productos, tipos de productos y ventas con una interfaz moderna y responsiva.

## 🚀 Características

- **Gestión de Clientes**: Crear, editar, listar y eliminar clientes
- **Gestión de Productos**: Administrar catálogo de productos con tipos y categorías
- **Gestión de Tipos de Producto**: Clasificar productos por categorías
- **Gestión de Ventas**: Crear ventas con múltiples productos y cálculos automáticos
- **Dashboard**: Estadísticas y resúmenes de ventas
- **Interfaz Moderna**: Diseño responsivo con PrimeNG y Tailwind CSS
- **Persistencia Local**: Almacenamiento de datos en localStorage

## 📋 Requisitos Previos

- Node.js (versión 18 o superior)
- npm (versión 9 o superior)
- Angular CLI (versión 20.1.6 o superior)

## 🔧 Instalación y Configuración

### 1. Clonar el repositorio

```bash
git clone https://github.com/duvans0404/front_inicial.git
cd front_inicial
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Ejecutar el servidor de desarrollo

```bash
ng serve
```

### 4. Abrir en el navegador

Navega a `http://localhost:4200/` para ver la aplicación.

## 🏗️ Estructura del Proyecto

```
src/
├── app/
│   ├── components/
│   │   ├── client/          # Gestión de clientes
│   │   ├── producto/        # Gestión de productos
│   │   ├── tipo-producto/   # Gestión de tipos de producto
│   │   ├── venta/           # Gestión de ventas
│   │   └── layout/          # Componentes de layout
│   ├── models/              # Interfaces y modelos de datos
│   ├── services/            # Servicios para manejo de datos
│   └── app.routes.ts        # Configuración de rutas
```

## 🛠️ Tecnologías Utilizadas

- **Angular 20.1.6**: Framework principal
- **PrimeNG**: Componentes de UI
- **Tailwind CSS**: Framework de estilos
- **TypeScript**: Lenguaje de programación
- **RxJS**: Programación reactiva
- **Angular Reactive Forms**: Formularios reactivos

## 📱 Funcionalidades Principales

### Gestión de Ventas
- Crear nuevas ventas con múltiples productos
- Cálculo automático de subtotales y totales
- Estados de venta (Pendiente, Completada, Cancelada)
- Búsqueda y filtrado de ventas

### Gestión de Productos
- Catálogo completo de productos
- Control de stock y precios
- Clasificación por tipos de producto
- Estados activo/inactivo

### Dashboard
- Estadísticas de ventas
- Resúmenes por estado
- Totales monetarios
- Filtros avanzados

## 🔧 Comandos de Desarrollo

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.1.6.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## 🚀 Despliegue

### Build para producción

```bash
ng build --configuration production
```

Los archivos de construcción se generarán en el directorio `dist/`.

### Despliegue en GitHub Pages

```bash
ng build --configuration production --base-href "https://duvans0404.github.io/front_inicial/"
npx angular-cli-ghpages --dir=dist/front_inicial
```

## 🤝 Contribuciones

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 👨‍💻 Autor

**Duvan** - [@duvans0404](https://github.com/duvans0404)

## 📞 Contacto

Si tienes alguna pregunta o sugerencia, no dudes en contactarme.

---

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
