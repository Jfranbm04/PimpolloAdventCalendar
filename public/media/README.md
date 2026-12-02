# Carpeta `public/media/`

Aquí van los archivos multimedia locales que se servirán en la web (tanto en local como en GitHub Pages).

## Estructura recomendada
- `public/media/ambient/`: música ambiental (ej. `navidad-suave.mp3`).
- `public/media/days/`: fotos, audios y vídeos ligeros de cada casilla (ej. `dia-03-desayuno.jpg`, `dia-07-audio.mp3`).
- `public/media/gallery/`: recuerdos para la galería desbloqueable (ej. `escapada-01.jpg`).

## Reglas para evitar fallos en GitHub Pages
1. Todo en **minúsculas** (`dia-05.jpg`, nunca `Dia-05.JPG`).
2. **Sin espacios, tildes ni ñ** (usa guiones medios `-`).
3. Si un vídeo pesa más de ~20-25 MB, es mejor subirlo a YouTube (oculto) o Google Drive / Vimeo y usar `kind: 'embed'` o `kind: 'external'` en `src/data/days.ts` o `src/data/gallery.ts`.
