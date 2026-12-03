# Verificación y resolución de problemas

Con el túnel levantado, comprobamos que las dos sedes se ven entre sí.

## Pruebas básicas

```bash
# Estado del túnel WireGuard
sudo wg show wg0

# Ping al otro extremo del túnel y a un equipo de la otra LAN
ping -c 4 10.10.0.2
ping -c 4 192.168.20.7

# Camino que siguen los paquetes
traceroute 192.168.20.7
```

![Ping y traceroute desde Madrid hacia la LAN de Sevilla](/capturas/ping-sedes.svg)

Si el `traceroute` muestra `10.10.0.2` como segundo salto, el tráfico está pasando por el túnel.

::: tip Comprobación rápida con OpenVPN
`sudo cat /var/log/openvpn/status.log` lista los clientes conectados, su IP real y la IP virtual asignada.
:::

## Problemas habituales

| Síntoma | Causa probable | Solución |
|---------|----------------|----------|
| No hay *handshake* | Puerto UDP cerrado o clave pública errónea | `sudo ufw status`, revisar claves |
| Ping al túnel sí, a la LAN no | Falta `ip_forward` o `AllowedIPs` | `sysctl net.ipv4.ip_forward` debe valer `1` |
| Funciona en un sentido | Falta la ruta de vuelta | Añadir ruta en el router de la otra sede |
| Se corta tras un tiempo | NAT del router cierra la sesión | `PersistentKeepalive = 25` |

## Diagnóstico con tcpdump

```bash
# ¿Llegan paquetes cifrados a la interfaz pública?
sudo tcpdump -ni eth0 udp port 51820

# ¿Salen los paquetes ya descifrados por el túnel?
sudo tcpdump -ni wg0 icmp
```

::: warning Cortafuegos del proveedor
Muchos proveedores cloud tienen un cortafuegos propio (*security groups*) además de `ufw`. Si no hay handshake, comprueba que el puerto `51820/udp` o `1194/udp` también está abierto ahí.
:::

## Lista de comprobación final

- ✅ Claves o certificados generados en cada sede.
- ✅ Puerto UDP abierto en ambos extremos.
- ✅ `net.ipv4.ip_forward = 1` activado.
- ✅ `AllowedIPs` / `iroute` incluyen la LAN remota.
- ✅ Rutas de vuelta configuradas en las LAN.
- ✅ Servicio habilitado al arranque con `systemctl enable`.
