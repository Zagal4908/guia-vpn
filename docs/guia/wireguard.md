# Servidor WireGuard

En esta página montamos un servidor WireGuard en Ubuntu y conectamos un cliente. Los mismos pasos sirven después para la [interconexión de sedes](/sedes/site-to-site).

## 1. Instalación

```bash
sudo apt update
sudo apt install -y wireguard
```

## 2. Generar las claves

Cada equipo tiene una **clave privada** (secreta, nunca se comparte) y una **clave pública** (se entrega al otro extremo).

```bash
cd /etc/wireguard
umask 077
wg genkey | sudo tee servidor.key | wg pubkey | sudo tee servidor.pub
```

::: warning Protege la clave privada
El fichero `servidor.key` debe tener permisos `600`. Quien tenga esa clave puede suplantar a tu servidor.
:::

## 3. Fichero de configuración del servidor

Creamos `/etc/wireguard/wg0.conf`:

```ini
[Interface]
# IP del servidor dentro del túnel
Address = 10.10.0.1/24
ListenPort = 51820
PrivateKey = <contenido de servidor.key>

# NAT para que los clientes salgan a Internet por eth0
PostUp   = iptables -A FORWARD -i wg0 -j ACCEPT; iptables -t nat -A POSTROUTING -o eth0 -j MASQUERADE
PostDown = iptables -D FORWARD -i wg0 -j ACCEPT; iptables -t nat -D POSTROUTING -o eth0 -j MASQUERADE

[Peer]
# Portátil del administrador
PublicKey = <clave pública del cliente>
AllowedIPs = 10.10.0.2/32
```

## 4. Activar el reenvío IP y arrancar

```bash
echo "net.ipv4.ip_forward=1" | sudo tee /etc/sysctl.d/99-wireguard.conf
sudo sysctl --system

sudo ufw allow 51820/udp
sudo systemctl enable --now wg-quick@wg0
```

## 5. Configuración del cliente

```ini
[Interface]
Address = 10.10.0.2/24
PrivateKey = <clave privada del cliente>
DNS = 1.1.1.1

[Peer]
PublicKey = <contenido de servidor.pub>
Endpoint = 203.0.113.10:51820
AllowedIPs = 10.10.0.0/24
PersistentKeepalive = 25
```

::: info ¿Qué es AllowedIPs?
Funciona a la vez como **tabla de rutas** y como **filtro**: indica qué direcciones se envían por el túnel hacia ese peer y qué direcciones de origen se aceptan de él.
:::

## 6. Comprobar el túnel

<div class="dos-columnas" style="display: grid; grid-template-columns: 1fr 2fr;">

![Salida del comando wg show](/capturas/wireguard-wg-show.svg)

<div>

### Lectura de `wg show`

El comando `sudo wg show` muestra el estado de la interfaz:

- **listening port**: el servidor escucha en `51820`.
- **endpoint**: IP pública y puerto desde los que se conecta el cliente.
- **latest handshake**: si aparece un tiempo reciente, el túnel está **activo**.
- **transfer**: bytes recibidos y enviados por el túnel.

Si *latest handshake* no aparece, revisa las claves públicas y que el puerto UDP esté abierto.

</div>
</div>

```bash
sudo wg show
ping -c 3 10.10.0.2
```

::: tip Truco
Con `wg-quick down wg0 && wg-quick up wg0` recargas la configuración tras editar `wg0.conf`.
:::
