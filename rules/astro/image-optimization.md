## Image Optimization

- **Use Astro's Image component** — Use Astro's `<Image />` component from `astro:content` for optimized image delivery; it prevents cumulative layout shift by enforcing width and height
- **Provide alt text** — Always provide `alt` text for images to improve accessibility and SEO
- **Specify dimensions** — Set `width` and `height` attributes on images to prevent layout shift and enable proper responsive sizing
- **Use modern image formats** — Leverage WebP, AVIF through Astro's automatic format selection; older browsers receive fallback formats
- **Implement lazy loading** — Use the `loading="lazy"` attribute on images to defer loading of off-screen images
- **Use responsive images** — Apply `srcset` and `sizes` attributes or Astro's built-in responsive image support for device-appropriate sizing
- **Compress images** — Compress images before including them in projects; use tools like Sharp, TinyPNG, or ImageOptim for pre-compression
- **Leverage CDN delivery** — Use a CDN for image delivery to reduce server load and improve performance for geographically distributed users
- **Use getImage function** — Apply `getImage()` function to programmatically optimize images without the component wrapper when needed