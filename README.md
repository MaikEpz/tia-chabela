# Restaurante Tía Chabela - Sitio Web Oficial en Astro

Sitio web moderno, rápido y responsive desarrollado con **Astro 5** y **Tailwind CSS** para el **Restaurante Tía Chabela**. Presenta el menú gastronómico tradicional por días, opciones bajo pedido, selector interactivo de tema Claro / Oscuro, filtro en tiempo real y enlaces directos a WhatsApp para pedidos.

---

## 🎨 Paleta y Diseño
- **Colores:** Blanco, Negro y escala de Grises (diseño monocromático de alta fidelidad y contraste).
- **Temas:** Conmutador interactivo entre **Modo Claro** y **Modo Oscuro** (persistencia en `localStorage` y detección de preferencia del sistema).
- **Logotipo:** Incorporado a partir de `Logo.svg` con coloración dinámica (`currentColor`).

---

## 🍽️ Estructura del Menú

### 📅 Viernes y Sábado
- **Salchipapa:** $1.00 / $1.50
- **Tamales:** $0.50
- **Humas:** 3 x $1.00
- **Papipollo:** $1.50
- **Chuzos de Pollo:** $2.00
- **Taza de Café:** $0.50
- **Pollo Asado:** $14.00
- **Medio Pollo Asado:** $7.00

### 📅 Domingo
- **Ceviche:** $1.00 / $1.50
- **Papas con cuero:** $1.50
- **Costilla:** $2.50
- **Encebollado:** $1.50
- **Seco de Pollo:** $2.00
- **Caldo de Pata:** $2.00
- **Caldo de Gallina:** $2.00
- **Consomé:** $1.50

### 👑 Bajo Pedido
- **Cuy Asado Tradicional:** Desde $15.00 a $20.00 (según tamaño, reserva previa).

### 📦 Nota Adicional
- **Para llevar:** +$0.25 en envases térmicos seguros.

---

## 🚀 Comandos de Ejecución

```bash
# Iniciar servidor de desarrollo
npm run dev

# Compilar para producción
npm run build

# Previsualizar la versión de producción
npm run preview
```

El sitio se abre en: [http://localhost:4321/](http://localhost:4321/)

---

## 📁 Archivos Clave del Proyecto
- `src/data/menu.ts`: Listado de todos los platos, precios, descripciones y horarios.
- `src/components/ThemeToggle.astro`: Botón para alternar tema claro / oscuro.
- `src/components/MenuSection.astro`: Catálogo con buscador en vivo y pestañas por día.
- `src/components/TakeawayNotice.astro`: Aviso del recargo de +$0.25 para llevar.
- `src/components/WhatsAppFloat.astro`: Botón flotante para pedidos rápidos.
