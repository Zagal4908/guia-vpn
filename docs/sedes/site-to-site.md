# VPN site-to-site

En una VPN **sitio a sitio** no se conecta un usuario, sino **dos redes completas**. Los equipos de cada oficina no necesitan instalar nada: el servidor VPN de cada sede hace de puerta de enlace hacia la otra.

## Escenario

![Topología de interconexión entre la sede de Madrid y la de Sevilla](/capturas/topologia-sedes.svg)

| | Sede Madrid | Sede Sevilla |
|---|---|---|
| Red local (LAN) | `192.168.10.0/24` | `192.168.20.0/24` |
| IP LAN del servidor VPN | `192.168.10.1` | `192.168.20.1` |
| IP pública | `203.0.113.10` | `198.51.100.20` |
| IP en el túnel | `10.10.0.1` | `10.10.0.2` |

<div class="dos-columnas" style="display: grid; grid-template-columns: 1fr 2fr;">

![Detalle del túnel entre las dos sedes](/capturas/tunel-detalle.svg)

<div>

### Cómo viaja un paquete

1. Un PC de Madrid (`192.168.10.50`) quiere hablar con un servidor de Sevilla (`192.168.20.7`).
2. Su puerta de enlace es el servidor VPN de Madrid, que ve que `192.168.20.0/24` está en `AllowedIPs` del peer de Sevilla.
3. El paquete se cifra y se envía a `198.51.100.20:51820`.
4. El servidor VPN de Sevilla lo descifra y lo entrega en su LAN.

La respuesta hace el camino inverso por el mismo túnel.

</div>
</div>

## Opción A: con WireGuard (recomendada)

### Sede Madrid: `/etc/wireguard/wg0.conf`

```ini
[Interface]
Address = 10.10.0.1/30
ListenPort = 51820
PrivateKey = <clave privada de Madrid>

[Peer]
# Sede Sevilla
PublicKey = <clave pública de Sevilla>
Endpoint = 198.51.100.20:51820
AllowedIPs = 10.10.0.2/32, 192.168.20.0/24
PersistentKeepalive = 25
```

### Sede Sevilla: `/etc/wireguard/wg0.conf`

```ini
[Interface]
Address = 10.10.0.2/30
ListenPort = 51820
PrivateKey = <clave privada de Sevilla>

[Peer]
# Sede Madrid
PublicKey = <clave pública de Madrid>
Endpoint = 203.0.113.10:51820
AllowedIPs = 10.10.0.1/32, 192.168.10.0/24
PersistentKeepalive = 25
```

### En ambas sedes

```bash
# Reenvío de paquetes entre interfaces
echo "net.ipv4.ip_forward=1" | sudo tee /etc/sysctl.d/99-vpn.conf
sudo sysctl --system

# Abrir el puerto y levantar el túnel
sudo ufw allow 51820/udp
sudo ufw route allow in on wg0 out on eth1
sudo ufw route allow in on eth1 out on wg0
sudo systemctl enable --now wg-quick@wg0
```

::: info Sin NAT entre sedes
En un site-to-site **no** se hace `MASQUERADE` entre las LAN: así cada sede ve las IP reales de la otra y se pueden aplicar reglas de cortafuegos por equipo.
:::

## Opción B: con OpenVPN

OpenVPN también puede unir sedes. El servidor (Madrid) necesita saber qué red hay detrás del cliente (Sevilla) mediante `route` + `iroute`.

En `/etc/openvpn/server/server.conf` de **Madrid** añadimos:

```ini
client-config-dir /etc/openvpn/ccd
route 192.168.20.0 255.255.255.0
push "route 192.168.10.0 255.255.255.0"
```

Y en el fichero `/etc/openvpn/ccd/sevilla` (el nombre debe coincidir con el CN del certificado):

```ini
iroute 192.168.20.0 255.255.255.0
```

::: warning Nombre del certificado
Si el fichero de `ccd` no se llama exactamente igual que el *Common Name* del certificado del cliente, OpenVPN ignorará el `iroute` y el tráfico hacia Sevilla no llegará.
:::

## Rutas en los equipos de la LAN

Si el servidor VPN **no** es la puerta de enlace por defecto de la oficina, hay que añadir una ruta estática en el router principal o en cada equipo:

```bash
# En un equipo de Madrid
sudo ip route add 192.168.20.0/24 via 192.168.10.1
```

Continúa con la [verificación del túnel](./verificacion).
