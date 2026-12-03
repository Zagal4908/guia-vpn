# Servidor OpenVPN

OpenVPN autentica a los equipos con **certificados digitales**. Por eso, antes de configurar el servidor hay que crear una pequeña **autoridad de certificación (CA)** con Easy-RSA.

## 1. Instalación

```bash
sudo apt update
sudo apt install -y openvpn easy-rsa
```

## 2. Crear la PKI con Easy-RSA

```bash
make-cadir ~/pki-vpn && cd ~/pki-vpn
./easyrsa init-pki
./easyrsa build-ca nopass                 # Autoridad de certificación
./easyrsa gen-req servidor nopass         # Petición del servidor
./easyrsa sign-req server servidor        # Firma del certificado del servidor
./easyrsa gen-req cliente1 nopass
./easyrsa sign-req client cliente1
openvpn --genkey secret ta.key            # Clave tls-crypt
```

Copiamos los ficheros necesarios al directorio del servidor:

```bash
sudo cp pki/ca.crt pki/issued/servidor.crt pki/private/servidor.key ta.key /etc/openvpn/server/
```

![Salida de Easy-RSA al firmar el certificado del servidor](/capturas/openvpn-easyrsa.svg)

::: warning Guarda la CA en lugar seguro
La clave privada de la CA (`pki/private/ca.key`) permite emitir certificados válidos. Lo ideal es guardarla en una máquina distinta del servidor VPN.
:::

## 3. Configuración del servidor

Fichero `/etc/openvpn/server/server.conf`:

```ini
port 1194
proto udp
dev tun

ca   ca.crt
cert servidor.crt
key  servidor.key
dh   none
tls-crypt ta.key

server 10.8.0.0 255.255.255.0
topology subnet
push "route 192.168.10.0 255.255.255.0"

cipher AES-256-GCM
keepalive 10 120
persist-key
persist-tun
user nobody
group nogroup
status /var/log/openvpn/status.log
verb 3
```

```bash
sudo systemctl enable --now openvpn-server@server
sudo ufw allow 1194/udp
```

## 4. Fichero del cliente (.ovpn)

```ini
client
dev tun
proto udp
remote 203.0.113.10 1194
resolv-retry infinite
nobind
cipher AES-256-GCM
verb 3

<ca>
-----BEGIN CERTIFICATE-----
... contenido de ca.crt ...
-----END CERTIFICATE-----
</ca>
<cert>
... contenido de cliente1.crt ...
</cert>
<key>
... contenido de cliente1.key ...
</key>
<tls-crypt>
... contenido de ta.key ...
</tls-crypt>
```

::: tip Un solo fichero
Incrustar los certificados dentro del `.ovpn` permite importar el perfil en el cliente OpenVPN de Windows, Android o macOS con un solo archivo.
:::

## 5. Revocar un cliente

Si un portátil se pierde, se revoca su certificado y se regenera la lista de revocación:

```bash
./easyrsa revoke cliente1
./easyrsa gen-crl
sudo cp pki/crl.pem /etc/openvpn/server/
echo "crl-verify crl.pem" | sudo tee -a /etc/openvpn/server/server.conf
sudo systemctl restart openvpn-server@server
```
