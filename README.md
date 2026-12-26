# Dos minutos

App web instalable (PWA) de hábitos: leer, estudiar y moverse.

- `public/` es todo el sitio (estático, sin compilación).
- Datos: Supabase, tablas `dm_days` y `dm_config` (una fila por usuario y día, con RLS).
- Despliegue en Cloudflare Workers: `npx wrangler deploy`

Al cambiar archivos de `public/`, sube el número de `CACHE` en `public/sw.js` para que los móviles reciban la versión nueva.
