# Deploy Kitchen Command Center (VPS)

This project is ready for Docker-based VPS hosting.

## 1) Prepare your VPS (Ubuntu)

Copy project to server, then run:

```bash
chmod +x deploy/scripts/bootstrap_ubuntu.sh
./deploy/scripts/bootstrap_ubuntu.sh
```

Log out and log back in.

## 2) Build + run

```bash
chmod +x deploy/scripts/deploy_vps.sh
HOST_PORT=80 ./deploy/scripts/deploy_vps.sh
```

Open:

- `http://<server-ip>/` or
- `http://<your-domain>/`

## 3) Add domain + SSL (recommended)

Use Cloudflare, Route53, or your DNS provider and point an A record to your VPS IP.

Then install reverse proxy + SSL (example with Caddy):

```bash
sudo apt-get install -y debian-keyring debian-archive-keyring apt-transport-https curl
curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | sudo gpg --dearmor -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' | sudo tee /etc/apt/sources.list.d/caddy-stable.list
sudo apt-get update
sudo apt-get install -y caddy
```

Set `/etc/caddy/Caddyfile`:

```caddy
yourdomain.com {
  reverse_proxy localhost:80
}
```

Then:

```bash
sudo systemctl reload caddy
```

## 4) Validate launch checklist

- Homepage loads with sticky cutoff timer.
- Quick reorder chips add items instantly.
- Inventory badges show In Stock / Low Stock / 86'D.
- 86'D disables add-to-cart and shows substitute action.
- Search handles `Mozarella`, `Mac & Cheese`, `Item #445`.
- Mini-cart minimum progress updates instantly.
- Requisition bulk delete removes checked items immediately.
