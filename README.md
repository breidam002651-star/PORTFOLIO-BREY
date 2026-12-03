# Portafolio · Breyder Damian Villadiego Duarte

Sitio estático (HTML5 + CSS3 + JavaScript vanilla). Sin build.

## Estructura
- `index.html`: contenido y estructura
- `styles.css`: estilos y variables de color
- `script.js`: idioma ES/EN, modales, copiar correo, menú móvil

## Probar en local
Abre `index.html` en el navegador, o ejecuta `python3 -m http.server 8000`.

## Publicar en GitHub
```bash
git init && git add . && git commit -m "Portafolio inicial"
git branch -M main
git remote add origin https://github.com/breidam002651-star/portfolio.git
git push -u origin main
```

## Desplegar en Vercel
1. En vercel.com elige **Add New → Project** e importa el repositorio.
2. Framework Preset: **Other**. Deja Build Command y Output Directory vacíos.
3. **Deploy**.

## Personalizar
Textos ES/EN y proyectos: objetos `I18N`, `PROJECTS` y `STACK` al inicio de `script.js`.
Colores: variables `:root` en `styles.css`.
