# HomeWallet — sitio de descarga

Landing page pública de HomeWallet. Presenta las funciones reales de la app,
los requisitos mínimos y recomendados para Android, las instrucciones de
instalación y la descarga del APK oficial.

## Desarrollo

Requiere Node.js `>=22.13.0`.

```bash
npm ci
npm run dev
```

## Validación

```bash
npm run lint
npm test
```

## Despliegue en Netlify

El repositorio incluye `netlify.toml`; Netlify ejecutará automáticamente:

```bash
npm run build:netlify
```

La salida publicable se genera en `netlify-dist`. La versión 1.0.16,
compilación 17, está incluida como
`public/download/HomeWallet-v1.0.16.apk`, por lo que Netlify la
publica junto con la página.

En Sites, la misma versión se sirve desde el almacenamiento de objetos configurado
mediante el binding lógico `APK_BUCKET` de `.openai/hosting.json`. Esa configuración
es independiente de la salida estática para Netlify.
