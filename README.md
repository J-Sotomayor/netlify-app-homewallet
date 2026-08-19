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

La salida publicable se genera en `netlify-dist`. Para habilitar la descarga del
APK se puede usar una de estas opciones:

1. Añadir el archivo como `public/download/homewallet.apk` antes de compilar.
2. Configurar en Netlify la variable de entorno `HOMEWALLET_APK_URL` con la URL
   HTTPS pública del APK.

Si no se configura ninguna de las dos, la página se publica correctamente, pero
el enlace de descarga no encontrará el archivo.

El APK se sirve desde el almacenamiento de objetos configurado mediante el
binding lógico `APK_BUCKET` de `.openai/hosting.json`; no se guarda dentro del
repositorio ni del paquete de Sites. Esa configuración es independiente de la
salida estática para Netlify.
