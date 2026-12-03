import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  lang: 'es-ES',
  title: 'Guía VPN',
  description: 'Guía de Redes Privadas Virtuales: configuración e interconexión de sedes con WireGuard y OpenVPN',

  // Debe coincidir con el nombre del repositorio de GitHub
  base: '/guia-vpn/',

  lastUpdated: true,

  themeConfig: {
    nav: [
      { text: 'Inicio', link: '/' },
      { text: 'Fundamentos', link: '/guia/que-es-una-vpn' },
      {
        text: 'Configuración',
        items: [
          { text: 'WireGuard', link: '/guia/wireguard' },
          { text: 'OpenVPN', link: '/guia/openvpn' }
        ]
      },
      { text: 'Interconexión de sedes', link: '/sedes/site-to-site' }
    ],

    sidebar: [
      {
        text: '1. Fundamentos',
        items: [
          { text: '¿Qué es una VPN?', link: '/guia/que-es-una-vpn' },
          { text: 'WireGuard vs OpenVPN', link: '/guia/comparativa' }
        ]
      },
      {
        text: '2. Configuración',
        items: [
          { text: 'Servidor WireGuard', link: '/guia/wireguard' },
          { text: 'Servidor OpenVPN', link: '/guia/openvpn' }
        ]
      },
      {
        text: '3. Interconexión de sedes',
        items: [
          { text: 'VPN site-to-site', link: '/sedes/site-to-site' },
          { text: 'Verificación y problemas', link: '/sedes/verificacion' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/Zagal4908/guia-vpn' }
    ],

    outline: { level: [2, 3], label: 'En esta página' },
    docFooter: { prev: 'Anterior', next: 'Siguiente' },
    lastUpdated: { text: 'Última actualización' },
    darkModeSwitchLabel: 'Apariencia',
    sidebarMenuLabel: 'Menú',
    returnToTopLabel: 'Volver arriba',
    search: { provider: 'local' },

    footer: {
      message: 'Trabajo de clase · Alumno nº 12: López Mariscal, David',
      copyright: 'Generado con VitePress y desplegado en GitHub Pages'
    }
  }
})
