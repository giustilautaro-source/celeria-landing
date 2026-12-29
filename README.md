# celeria-landing

La página de inicio de [www.celeria.app](https://www.celeria.app).

**Lo que se sube a `main` sale publicado solo, en un par de minutos.** Si algo está roto y no compila, queda la versión anterior.

## Dónde está cada cosa

| Qué querés cambiar | Dónde |
| --- | --- |
| Textos, secciones y preguntas frecuentes | `src/app/page.tsx` |
| Planes y precios | `src/lib/planes.ts` (leer el aviso de abajo) |
| Fotos y video | `public/landing` |
| Formulario "Probar gratis" | `src/components/formulario-prueba.tsx` |
| Logo e ícono de WhatsApp | `src/components/marca.tsx` |
| Colores generales, letras y animaciones | `src/app/globals.css` |

Para cambiar una foto, dejá la nueva en `public/landing` y poné su nombre en la página. Los tamaños para celular y compu se arman solos.

## Verla en tu compu

```bash
npm install
npm run dev
```

Se abre en http://localhost:3000. Si agregás una foto con la página abierta, frená y volvé a correr `npm run dev`.

## Antes de tocar

- **Precios:** están acá y también en la app, que es la que cobra. Si cambian, avisale a Lautaro para cambiar los dos a la vez.
- **Formulario:** en tu compu y en la vista previa se ve, pero no se envía. Solo funciona en www.celeria.app, porque lo recibe la app. Si agregás o sacás una pregunta, avisale a Lautaro.
- **Este proyecto es público:** lo ve cualquiera. Nunca subas claves, contraseñas, datos de clientes ni capturas con datos reales.
- **Código de otros sitios:** no agregues scripts de afuera (chats, contadores, píxeles) sin consultarlo. La página comparte dirección con la app.
- Todo lo que se carga vive en `/landing/…`. Una foto fuera de `public/landing` no se ve en www.celeria.app.
