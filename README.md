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

El APK se sirve desde el almacenamiento de objetos configurado mediante el
binding lógico `APK_BUCKET` de `.openai/hosting.json`; no se guarda dentro del
repositorio ni del paquete estático de la web.
