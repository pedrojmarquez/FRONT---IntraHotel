
# Frontend - IntraHotel (Angular)

Este es el frontend del sistema de gestión hotelera "IntraHotel", desarrollado con Angular. Está diseñado como una aplicación interna para empleados del hotel, permitiendo gestionar habitaciones, reservas, incidencias, limpieza y facturación.

## 🧩 Funcionalidades

- Visualización y filtrado de habitaciones por planta, estado, tipo y capacidad.
- Gestión de incidencias y mantenimiento, con subida de imágenes desde dispositivos móviles.
- Visualización de limpieza diaria y logs asociados.
- Búsqueda avanzada de habitaciones, reservas y clientes.
- Generación y descarga de facturas desde el panel de checkout.

## 🛠 Tecnologías utilizadas

- Angular 17
- Bootstrap 5
- PrimeNG
- RxJS
- HTML + CSS + TypeScript

## 📦 Versiones utilizadas

- Angular CLI: 15.0.2
- Node.js: 14.20.0
-  npm 6.14.17

## 🚀 Instalación

1. Clona el repositorio:

```bash
  git clone http://castelargitlab.duckdns.org:8085/pedromarquez/front-fct.git
cd front-fct
```

2. Instala las dependencias:

```bash
  npm install
```




3. Levanta el servidor de desarrollo:

```bash
  ng serve
```

Accede a `http://localhost:4200`.

## 🔒 Acceso

Requiere login de empleado registrado.

## 📂 Estructura destacada

- `components/` – Componentes principales.
- `components/modals/` – Modales.
- `services/` – Servicios Angular que consumen la API.
- `models/` – Interfaces de datos.
- `guards/` – Control de acceso.

## 👨‍💻 Autor

Desarrollado como Proyecto Final de Ciclo DAM por Pedro Javier Márquez Fabián.
