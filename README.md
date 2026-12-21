# Kangdeanesa

Web estática de [kangdeanesa.com](https://kangdeanesa.com) con Astro y TypeScript. Usamos Node.js 24 y npm.

## Desarrollo local

```sh
npm ci
npm run dev
```

La portada está en `src/pages/index.astro`. Las páginas comparten `src/layouts/Base.astro` y `src/styles/global.css`. Los archivos de `public/` se copian directamente a la web.

## Verificación y publicación

Ejecuta `npm run build` para generar `dist/` y `npm run preview` para revisar la compilación.

Antes de integrar la migración en `main`, selecciona **GitHub Actions** como origen en **Settings → Pages → Build and deployment** y conserva el dominio personalizado `kangdeanesa.com`. El flujo de trabajo compila las solicitudes de cambios y publica únicamente desde `main`. El dominio también figura en `public/CNAME`.
