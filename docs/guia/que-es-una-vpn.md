# ¿Qué es una VPN?

Una **Red Privada Virtual** (VPN, *Virtual Private Network*) es una tecnología que crea un **túnel cifrado** entre dos o más equipos a través de una red pública como Internet. Todo lo que viaja dentro del túnel queda oculto y protegido, de modo que los extremos se comunican como si estuvieran conectados a la misma red local.

![Esquema de una VPN: dos redes unidas por un túnel cifrado a través de Internet](/capturas/esquema-vpn.svg)

## Para qué se usa

<div class="dos-columnas" style="display: grid; grid-template-columns: 1fr 2fr;">

![Icono de túnel VPN](/capturas/logo-vpn.svg)

<div>

### El túnel cifrado

Cuando un paquete sale de un extremo de la VPN, el software lo **encapsula** dentro de otro paquete, lo **cifra** y lo envía por Internet al otro extremo. Allí se descifra y se entrega a su destino real.

- **Confidencialidad**: nadie en medio puede leer el tráfico.
- **Integridad**: cualquier modificación del paquete se detecta.
- **Autenticación**: solo los equipos con las claves correctas pueden unirse.

</div>
</div>

## Tipos de VPN

| Tipo | Descripción | Ejemplo de uso |
|------|-------------|----------------|
| **Acceso remoto** (*road warrior*) | Un equipo individual se conecta a la red de la empresa. | Teletrabajo desde casa. |
| **Sitio a sitio** (*site-to-site*) | Dos routers o servidores unen redes completas. | Conectar la sede de Madrid con la de Sevilla. |
| **Malla** (*mesh*) | Cada nodo se conecta con todos los demás. | Varias oficinas sin un nodo central. |

::: info Concepto clave: encapsulación
Un paquete de la LAN `192.168.10.5 → 192.168.20.7` viaja metido dentro de otro paquete `IP pública Madrid → IP pública Sevilla`. Los routers de Internet solo ven el paquete exterior, nunca el contenido.
:::

## Protocolos más usados

- **WireGuard**: moderno, muy rápido, integrado en el núcleo de Linux desde la versión 5.6. Usa criptografía fija (Curve25519, ChaCha20, Poly1305).
- **OpenVPN**: veterano, muy flexible, basado en TLS. Funciona por UDP o TCP y atraviesa casi cualquier cortafuegos.
- **IPsec**: estándar clásico en routers comerciales, más complejo de configurar.

En esta guía nos centramos en **WireGuard** y **OpenVPN** porque son libres, multiplataforma y los más usados en servidores Linux.

::: tip Consejo
Si vas a montar tu primera VPN, empieza por WireGuard: su configuración cabe en un fichero de 10 líneas.
:::

## Requisitos previos del laboratorio

Para seguir la guía se usan dos máquinas **Ubuntu Server 24.04**, una en cada sede, con acceso `sudo`. Comprueba la versión del sistema y las interfaces:

```bash
lsb_release -a
ip -brief address
```

::: warning Atención
Las direcciones IP públicas de esta guía (`203.0.113.10` y `198.51.100.20`) pertenecen a rangos reservados para documentación. Sustitúyelas por las IP reales de tus servidores.
:::
