# 🚀 Guía de Despliegue - Voltaicos Ingeniería

## 1. Configuración GitHub (VS Code/Antigravity)

### Paso 1: Inicializar Git
En VS Code:
1. Abre la pestaña **Source Control** (icono de ramas ⟨⟩)
2. Haz clic en **"Initialize Repository"**

### Paso 2: Hacer commit inicial
```bash
# En la terminal de VS Code (Terminal > New Terminal)
git add .
git commit -m "Version inicial del sitio web"
```

### Paso 3: Publicar en GitHub
1. Haz clic en **"Publish to GitHub"**
2. Inicia sesión con tu cuenta **samu1606**
3. Nombre del repositorio: `voltaicos-ingenieria`
4. Marca **Public** (para Cloudflare Pages)
5. Haz clic en **Publish**

---

## 2. Despliegue en Cloudflare Pages (GRATIS)

### Paso 1: Crear cuenta en Cloudflare
1. Ve a https://dash.cloudflare.com/sign-up
2. Usa tu email o inicia sesión con GitHub

### Paso 2: Crear nuevo proyecto
1. En el dashboard, haz clic en **"Pages"**
2. Haz clic en **"Create a project"**
3. Selecciona **"Connect to Git"**
4. Autoriza Cloudflare a acceder a tu GitHub
5. Selecciona el repositorio `voltaicos-ingenieria`

### Paso 3: Configurar build
- **Framework preset:** None (es HTML estático)
- **Build command:** (dejar vacío)
- **Build output directory:** (dejar vacío o poner `.`)

### Paso 4: Deploy
Haz clic en **"Save and Deploy"**

### Paso 5: Configurar dominio personalizado (opcional)
Si tienes dominio propio:
1. Ve a **Custom domains**
2. Agrega tu dominio
3. Sigue las instrucciones de DNS

---

## 3. Actualizar el sitio (después de cambios)

Cada vez que hagas cambios:
```bash
git add .
git commit -m "Descripción de cambios"
git push origin main
```

Cloudflare Pages se actualiza automáticamente en ~1 minuto.

---

## 📋 Checklist antes de publicar

- [ ] Todas las imágenes están en `/images/`
- [ ] Las imágenes están optimizadas (< 300KB)
- [ ] El formulario de contacto tiene tu email configurado
- [ ] Los enlaces a redes sociales están correctos
- [ ] Se ve bien en móvil (responsive)
- [ ] El logo se ve bien

---

## 🆘 Solución de problemas

### Error: "fatal: not a git repository"
```bash
git init
git add .
git commit -m "Inicial"
```

### Error: "remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/samu1606/voltaicos-ingenieria.git
```

### El sitio no se actualiza en Cloudflare
1. Ve a Cloudflare Pages
2. Selecciona tu proyecto
3. Ve a **Deployments**
4. Verifica que el último commit aparece

---

**¿Preguntas?** Revisa la documentación:
- GitHub: https://docs.github.com
- Cloudflare Pages: https://developers.cloudflare.com/pages
