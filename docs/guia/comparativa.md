# WireGuard vs OpenVPN

Las dos soluciones crean túneles seguros, pero tienen filosofías distintas. Esta tabla resume las diferencias más importantes a la hora de elegir.

| Característica | WireGuard | OpenVPN |
|----------------|-----------|---------|
| Año de aparición | 2016 | 2001 |
| Líneas de código | ~4.000 | ~70.000 (+ OpenSSL) |
| Dónde se ejecuta | Núcleo de Linux | Espacio de usuario |
| Transporte | Solo UDP | UDP o TCP |
| Puerto por defecto | `51820/udp` | `1194/udp` |
| Autenticación | Pares de claves públicas | Certificados X.509 (PKI) |
| Cifrado | ChaCha20-Poly1305 (fijo) | Configurable (AES-256-GCM…) |
| Rendimiento | Muy alto | Medio |
| Facilidad de configuración | Muy sencilla | Más compleja |

![Comparativa de rendimiento entre WireGuard y OpenVPN](/capturas/comparativa-rendimiento.svg)

::: info Datos orientativos
Las cifras de la gráfica son ilustrativas de un enlace de 1 Gbit/s en un laboratorio. El rendimiento real depende del hardware, la CPU y la red.
:::

## ¿Cuál elegir?

**Elige WireGuard si…**
- Quieres máximo rendimiento y baja latencia.
- Controlas los dos extremos (por ejemplo, dos servidores Linux de tus sedes).
- Prefieres una configuración corta y fácil de auditar.

**Elige OpenVPN si…**
- Necesitas atravesar cortafuegos que solo dejan pasar TCP/443.
- La empresa ya tiene una infraestructura de certificados (PKI).
- Necesitas compatibilidad con equipos o clientes antiguos.

::: tip Recomendación
Para **interconectar sedes** con servidores Linux propios, WireGuard es la opción más práctica. OpenVPN sigue siendo ideal para dar **acceso remoto** a muchos usuarios con certificados individuales que se pueden revocar.
:::
