# Fade District

Sitio web y sistema de gestión de turnos para **Fade District**, diseñado con una estética minimalista en blanco y negro, tipografía editorial y flujo de reservas conectado en tiempo real con Supabase.

---

## Capturas

### Portada
![Portada de Fade District](docs/screenshots/hero.jpg)

### Sistema de Reservas
| Selección de fecha | Selección de horario |
| :---: | :---: |
| ![Selección de fecha](docs/screenshots/booking-date.jpg) | ![Selección de horario](docs/screenshots/booking-time.jpg) |

| Datos del cliente | Panel de administración |
| :---: | :---: |
| ![Datos del cliente](docs/screenshots/booking-info.jpg) | ![Panel de administración](docs/screenshots/admin-panel.jpg) |

---

## Características

- **Estética minimalista B&W:** diseño monocromático con tipografía **Syne** para títulos y **Space Grotesk** para cuerpo.
- **Animaciones y desplazamiento suave:** transiciones con Framer Motion y scroll fluido con Lenis.
- **Galería Bento:** grilla asimétrica con imágenes y videos administrables, incluyendo recorte proporcional (`react-easy-crop`).
- **Sistema de reservas en tiempo real:** selección de fecha, horario disponible, validación de datos, prevención de dobles reservas y actualización automática vía Supabase Realtime.
- **Panel de administración (`/admin`):** autenticación con Supabase Auth para gestionar agenda (mover o cancelar turnos), habilitar/deshabilitar horarios, actualizar la galería y editar la ubicación del local.

---

## Stack Tecnológico

| Tecnología | Uso |
|---|---|
| **Next.js 16** | Framework React (App Router) |
| **React 19** | Interfaz de usuario |
| **TypeScript 5** | Tipado estático |
| **Tailwind CSS v4** | Estilos y diseño responsivo |
| **Framer Motion 12** | Animaciones y transiciones |
| **Lenis** | Smooth scroll |
| **Supabase** | Base de datos PostgreSQL, Auth, Storage y Realtime |
| **React Easy Crop** | Recorte de imágenes en el panel de galería |
| **Lucide React** | Iconografía |

---

## Instalación y Uso

```bash
git clone https://github.com/PauloTorres12/FadeDistrict.git
cd FadeDistrict
npm install
npm run dev
```

Abrir `http://localhost:3000` en el navegador.

### Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run build` | Genera el build de producción |
| `npm run start` | Inicia el servidor de producción |
| `npm run lint` | Ejecuta ESLint sobre el proyecto |

---

## Estructura del Proyecto

```text
FadeDistrict/
├── docs/screenshots/           Capturas del sitio y panel
├── public/assets/              Recursos gráficos
├── src/
│   ├── app/
│   │   ├── admin/page.tsx      Ruta del panel de administración
│   │   ├── globals.css         Estilos globales
│   │   ├── icon.jpeg           Ícono de la aplicación
│   │   ├── layout.tsx          Layout raíz, fuentes y metadata
│   │   └── page.tsx            Página principal
│   ├── components/
│   │   ├── Navbar.tsx          Barra de navegación
│   │   ├── Hero.tsx            Sección principal
│   │   ├── Gallery.tsx         Galería Bento
│   │   ├── Booking.tsx         Sistema de reservas
│   │   ├── Contact.tsx         Contacto y redes
│   │   ├── Footer.tsx          Pie de página
│   │   ├── LenisProvider.tsx   Proveedor de smooth scroll
│   │   ├── AdminDashboard.tsx  Contenedor y auth del panel admin
│   │   ├── AdminAgenda.tsx     Gestión de turnos
│   │   ├── AdminHorarios.tsx   Configuración de horarios
│   │   ├── AdminGallery.tsx    Gestión y recorte de galería
│   │   └── AdminLocation.tsx   Configuración de ubicación
│   └── lib/
│       ├── dates.ts            Utilidades de fecha y calendario
│       ├── settings.ts         Configuración y ubicación del local
│       └── supabase.ts         Cliente de Supabase
├── eslint.config.mjs
├── next.config.ts
├── postcss.config.mjs
├── tsconfig.json
└── package.json
```

---

Proyecto privado perteneciente a **Fade District**.
