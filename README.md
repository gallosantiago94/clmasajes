# Espacio de Masajes

Web compilada para **clmasajes.com.ar**. La carpeta `public/` contiene las páginas y sus recursos. Netlify usa `netlify.toml` para servirla y conectar `/api/` al sitio de ChatGPT Sites, donde se guardan el contenido, las fotos y la disponibilidad.

## Publicar con GitHub y Netlify

1. Descomprimí el ZIP y subí su contenido a la raíz de un repositorio de GitHub. Dejá `public/`, `netlify/` y `netlify.toml` al mismo nivel.
2. En Netlify, importá ese repositorio. Dejá vacío el comando de compilación. La carpeta de publicación es `public` y está indicada en `netlify.toml`.
3. Abrí la URL que Netlify asigna al sitio. Probá la web, la pantalla `/admin/` y el calendario.
4. En **Domain management** de Netlify, agregá `clmasajes.com.ar` y definilo como dominio principal. Copiá los registros DNS que indique Netlify en el proveedor que administra el DNS del dominio. Si vas a usar `www.clmasajes.com.ar`, agregalo también en Netlify y configurá el registro que te indique.
5. Una vez verificado el DNS, comprobá que Netlify tenga activo el certificado HTTPS. Entrá a `https://clmasajes.com.ar/` y `https://clmasajes.com.ar/admin/`.

El panel usa la contraseña que ya configuraste. Los cambios se reflejan en el dominio nuevo y en la vista de ChatGPT Sites porque comparten la misma agenda y el mismo contenido. Para que el panel y la agenda funcionen, mantené activo el sitio de ChatGPT Sites. El botón de reserva abre WhatsApp con el mensaje armado.
