# Carpeta de Imágenes para Servicios

Esta carpeta contiene las imágenes profesionales para cada uno de los 6 servicios de Voltaicos Ingeniería.

## Especificaciones

- **Formato:** WebP (mejor calidad con menor peso)
- **Dimensiones:** 800x600px (aspect ratio 4:3)
- **Peso máximo:** 150KB por imagen
- **Estilo:** Fotografías profesionales de ingeniería eléctrica

## Imágenes Necesarias

1. **redes-electricas.webp** - Tableros eléctricos, instalaciones de baja/media tensión
2. **ambientes-especiales.webp** - Cuarto técnico hospitalario o data center
3. **distribucion-transformacion.webp** - Transformadores, subestaciones
4. **montajes-civiles.webp** - Canalizaciones, ductos, infraestructura
5. **automatizacion-control.webp** - PLC, tableros de control industrial
6. **energia-solar.webp** - Paneles solares fotovoltaicos en instalación

## Cómo Convertir a WebP

Si tienes imágenes en JPG o PNG, puedes convertirlas:

```bash
# Instalar herramienta (si no la tienes)
brew install webp

# Convertir imagen
cwebp -q 85 imagen-original.jpg -o nombre-servicio.webp
```

O usa herramientas online como [Squoosh.app](https://squoosh.app/)
