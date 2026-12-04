# Fade District — Barbería Premium

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-FF0055?style=for-the-badge&logo=framer&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)

**Sitio web premium para barbería con estética minimalista B&W, animaciones de alta gama, sistema de reservas y panel de administración.**

[🔗 Ver Demo en Vivo](https://fade-district.vercel.app) · [📱 Vista Móvil](https://fade-district.vercel.app)

</div>

---

## 📸 Preview

<div align="center">

| Desktop | Mobile |
|---------|--------|
| Hero con efecto Glitch + Scroll Indicator | Responsive con menú hamburguesa |
| Galería Bento interactiva con lightbox | Cards adaptativas |
| Sistema de reservas paso a paso | Flujo completo de booking |
| Panel Admin (Agenda, Horarios y Galería) | Gestión adaptable en móvil |

</div>

---

## ✨ Características

- 🎨 **Diseño Minimalista B&W** — Estética blanco y negro alineada a la identidad visual de la marca
- ✍️ **Tipografía Premium** — Syne (headings) + Space Grotesk (body)
- 🌀 **Animaciones High-End** — Efecto glitch sutil, staggered reveals y parallax scroll con Framer Motion
- 📱 **100% Responsive** — Diseñado mobile-first con breakpoints optimizados
- 🖼️ **Galería Bento** — Grid asimétrico con lightbox expandible y recorte de imágenes en admin (`react-easy-crop`)
- 📅 **Sistema de Reservas** — Flujo paso a paso: Servicio → Fecha → Hora → Confirmación
- 🧭 **Navegación Dinámica** — Transición de logo al hacer scroll
- 🔄 **Smooth Scroll** — Integración con Lenis (`LenisProvider`)
- 🛡️ **Panel de Administración** — Gestión de agenda (`AdminAgenda`), horarios (`AdminHorarios`) y galería (`AdminGallery`)

---

## 🛠️ Stack Tecnológico

| Tecnología | Uso |
|---|---|
| **Next.js 16** | Framework React (App Router) |
| **React 19** | Biblioteca de interfaz de usuario |
| **TypeScript 5** | Tipado estático |
| **Tailwind CSS v4** | Sistema de estilos |
| **Framer Motion 12** | Animaciones y transiciones |
| **Lenis** | Smooth scroll |
| **Supabase JS** | Base de datos, almacenamiento y cliente backend |
| **React Easy Crop** | Recorte de imágenes en el panel de galería |
| **Lucide React** | Iconografía |

---

## 🚀 Instalación y Uso

```bash
# Clonar el repositorio
git clone https://github.com/PauloTorres12/FadeDistrict.git
cd FadeDistrict

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000) en el navegador.

### Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run build` | Genera el build de producción |
| `npm run start` | Inicia el servidor de producción |
| `npm run lint` | Ejecuta ESLint sobre el proyecto |

---

## 📁 Estructura del Proyecto

```
FadeDistrict/
├── public/                     ← Recursos estáticos y galería
├── src/
│   ├── app/
│   │   ├── admin/
│   │   │   └── page.tsx        ← Ruta del panel de administración
│   │   ├── globals.css         ← Sistema de diseño + animaciones
│   │   ├── icon.jpeg           ← Ícono de la aplicación
│   │   ├── layout.tsx          ← Layout raíz (fuentes, metadata SEO)
│   │   └── page.tsx            ← Página principal
│   ├── components/
│   │   ├── Navbar.tsx          ← Navegación dinámica
│   │   ├── Hero.tsx            ← Sección hero + efecto glitch
│   │   ├── Gallery.tsx         ← Galería bento interactiva
│   │   ├── Booking.tsx         ← Sistema de reservas
│   │   ├── Contact.tsx         ← Información de contacto
│   │   ├── Footer.tsx          ← Pie de página
│   │   ├── LenisProvider.tsx   ← Proveedor de smooth scroll
│   │   ├── AdminDashboard.tsx  ← Contenedor principal del panel admin
│   │   ├── AdminAgenda.tsx     ← Gestión de turnos y agenda
│   │   ├── AdminHorarios.tsx   ← Configuración de horarios
│   │   └── AdminGallery.tsx    ← Gestión y recorte de galería
│   └── lib/
│       └── supabase.ts         ← Cliente de Supabase
├── eslint.config.mjs
├── next.config.ts
├── postcss.config.mjs
├── tsconfig.json
└── package.json
```

---

## 🗺️ Roadmap

- [x] Diseño UI/UX completo (B&W minimalista)
- [x] Animaciones premium (glitch, staggered, parallax)
- [x] Sistema de reservas (frontend)
- [x] Panel de administración (Agenda, Horarios y Galería)
- [x] Responsive design
- [ ] **Integración Supabase completa** — Persistencia de turnos, horarios y galería en producción
- [ ] **Mercado Pago** — Pasarela de pagos para reservas
- [ ] **Auth real** — Login de administrador con Supabase Auth
- [ ] **Deploy** — Vercel con dominio personalizado
- [ ] **SEO avanzado** — Open Graph, sitemap, robots.txt

---

## 📄 Licencia

Este proyecto es privado y pertenece a **Fade District**.

---

<div align="center">

Hecho con 🖤 por el equipo de **Fade District**

</div>
