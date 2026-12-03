---
layout: home

hero:
  name: "Guía VPN"
  text: "Redes Privadas Virtuales"
  tagline: Configuración e interconexión de sedes con WireGuard y OpenVPN
  image:
    src: /capturas/logo-vpn.svg
    alt: Túnel VPN
  actions:
    - theme: brand
      text: Empezar la guía
      link: /guia/que-es-una-vpn
    - theme: alt
      text: Configurar WireGuard
      link: /guia/wireguard
    - theme: alt
      text: Unir dos sedes
      link: /sedes/site-to-site

features:
  - icon: 🔐
    title: Fundamentos
    details: Qué es una VPN, cómo funciona un túnel cifrado y qué diferencia a WireGuard de OpenVPN.
    link: /guia/que-es-una-vpn
  - icon: ⚡
    title: WireGuard
    details: Instalación, generación de claves y configuración de wg0.conf paso a paso en Linux.
    link: /guia/wireguard
  - icon: 🛡️
    title: OpenVPN
    details: Montaje de una PKI con Easy-RSA, configuración del servidor y del cliente.
    link: /guia/openvpn
  - icon: 🏢
    title: Interconexión de sedes
    details: Túnel site-to-site entre Madrid y Sevilla, rutas, reenvío IP y verificación.
    link: /sedes/site-to-site
---
