# Chez Barbotine (React + Vite + Firebase)

Web de la asociación de cerámica Chez Barbotine (Pessac).

## Desarrollo
```bash
npm install
cp .env.example .env.local   # rellenar con las claves de Firebase
npm run dev
```
Sin variables de Firebase la web funciona (cursos, textos), pero login, galería, eventos, contacto y admin quedan desactivados.

## Dónde se edita cada cosa
| Qué | Dónde |
|---|---|
| Correo, dirección, redes (Instagram, Facebook, Twitter/X, TikTok), HelloAsso, vídeo de portada, Mailchimp, publicaciones de Instagram, % descuento socios | `src/config.js` |
| Cursos, precios (número o `null`), cursos destacados (`"vedette": true`) | `public/data/cours.json` |
| Respuestas del bot de ayuda | `public/data/faq.json` |
| Eventos | Panel admin > Événements |
| Colores | variables al inicio de `src/index.css` |

## Activar Firebase (una vez)
1. Crear proyecto en console.firebase.google.com. **Authentication** > Correo/contraseña. **Firestore** y **Storage** (Storage puede exigir el plan Blaze; el uso pequeño suele quedar dentro de la capa gratuita, pero revisa la facturación).
2. Copiar las claves a `.env.local` y a Vercel (Settings > Environment Variables), junto con `VITE_ADMIN_EMAILS` y/o `VITE_ADMIN_DOMAIN`.
3. En `firestore.rules` y `storage.rules`, sustituir `CORREO-ADMIN@EXEMPLE.FR` por los mismos correos (o activar la línea del dominio) y **Publicar** ambos archivos. Es lo que protege los datos de verdad.
4. Authentication > Settings > Authorized domains: añadir el dominio de Vercel y el propio.

## Entrar como administrador
1. `/inscription`: crear la cuenta con un correo autorizado.
2. Pulsar el enlace del e-mail de verificación (sin esto no hay acceso admin).
3. `/connexion`: te lleva a `/admin`. En `/profil` hay "J'ai vérifié, actualiser" si ya tenías sesión abierta.

## Funciones
- **Admin**: mensajes, inscripciones (confirmar, registrar pago), pagos, cuentas (marcar socio), galería (subir/borrar fotos), eventos, códigos promo, suscriptores de newsletter.
- **Galería**: fotos subidas + publicaciones de Instagram (`instagramPosts`), comentarios (usuarios con e-mail verificado).
- **Eventos**: calendario mensual, filtros por categoría, "Añadir a Google Agenda".
- **Promos**: el código se valida al reservar; remisión de socio y código no se acumulan (se aplica la mejor). Los precios los confirma la asociación.
- **Newsletter**: Mailchimp si pones `mailchimpAction`; si no, guarda en Firebase (copiar lista desde admin).
- **Perfil**: inscripciones, historial de pagos (los registra el admin), preferencias.
- **Bot de ayuda**: icono "?" abajo a la derecha, sin servicios externos.

## Despliegue
`git push` a `main` → Vercel (framework Vite, salida `dist`).

## Novedades de esta versión
- **Legal/RGPD:** `/mentions-legales` y `/confidentialite` (texto tipo, **debe validarlo la asociación**), Instagram solo tras clic, botón "Supprimer mon compte".
- **Cursos y FAQ editables desde `/admin`** (pestañas Cours y Bot d'aide). Primera vez: pulsar "Importar" en cada pestaña. Las reservas solo se abren con los cursos guardados ahí.
- **Cursos "Complet"** → las solicitudes pasan a lista de espera. Exportar inscripciones a CSV.
- **Reglas de Firestore** validan que el precio coincida con el del curso y que el código exista; el admin sigue confirmando cada solicitud.
- **Fotos** se comprimen a WebP (máx. 1600 px) al subirlas. Contraste de color corregido (AA).
- **App Check (opcional):** pon `VITE_RECAPTCHA_SITE_KEY` y activa App Check en la consola de Firebase.
- **Avisos por e-mail (opcional, sin probar):** carpeta `functions/` + extensión *Trigger Email*. Requiere plan Blaze y `firebase deploy --only functions`.
- Sitemap en `public/sitemap.xml` (cambia el dominio si no es chezbarbotine.fr).

## Foto de la sección "La Cuisson"
Pon una foto de horno/cerámica **propia** (o libre de derechos: Unsplash, Pexels) en `public/media/cuisson.jpg` y en `src/config.js` escribe `cuissonImage: '/media/cuisson.jpg'`. Sin foto se muestra un degradado de brasas. Recomendado: JPG/WebP de menos de 300 KB, ancho 1600 px.
