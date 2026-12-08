# Casa Wiki · Pendientes

## Recordatorios

- [ ] **Sincronizar las descripciones nuevas con Neon al avanzar.** La base local `casawiki_db` ya tiene las descripciones actualizadas de los **37 productos de álamo** (13 mesas + 24 muebles): sin emojis, con los párrafos de IMPORTANTE/color y entrega en **20 días**. Falta replicarlo en Neon `casawiki-db` con backup previo.
- [ ] **Crear el combo ovalada + sillas Bali tapizadas en producción.** El producto ya está en `casawiki_db` con 3 variantes y su foto procesada; falta insertarlo en Neon y subir la imagen a `casawiki-images`.
- [ ] **Subir las fotos redimensionadas al Blob.** Las 88 imágenes de producto de `casa-wiki-backend/.storage` ya están en 1000×1000, WebP calidad 80. Falta subirlas a `casawiki-images` para que producción use las nuevas.
- [ ] **Cambiar el mail owner del proyecto.** Hoy `OWNER_EMAIL` apunta a `legasmuebles@gmail.com` (cuenta heredada de Legas). Cuando avancemos, definir la cuenta definitiva de Casa Wiki, actualizar `OWNER_EMAIL` en el backend (Vercel `casa-wiki-backend` + `.env` local) y ajustar el usuario owner en `casawiki_db` / Neon `casawiki-db`.
- [ ] Agregar los redirect URIs de Google para `casawiki.vercel.app` y `casa-wiki-admin.vercel.app`.
- [ ] Crear un cliente OAuth propio de Casa Wiki (hoy comparte el de Legas).
- [ ] Token real de MercadoPago de producción y habilitar `NEXT_PUBLIC_MP_ENABLED` (el preview `dev` ya usa credenciales de prueba).
- [ ] **Migrar de Preferences API a Orders API** antes de publicar. MP marcó Preferences como legacy: sigue soportada, pero las funciones nuevas salen solo en Orders. Cambia solo el backend (crear orden + `checkout_url` en vez de preferencia + `init_point`).
- [ ] SMTP/remitente propio para mails de pedido.
- [ ] Actualizar el número de WhatsApp en Vercel (`NEXT_PUBLIC_WHATSAPP_PHONE` y `WHATSAPP_PHONE` siguen con el viejo `5491145892000`); en código ya está el definitivo `5491124097141`.
- [ ] Revisar el fair-use de Vercel (bloqueo hasta ~20/12/2026) o pasar a Pro.
