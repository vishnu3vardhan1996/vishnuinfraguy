# Vishnuvardhan Chellamuthu — Cloud & DevSecOps Portfolio

A responsive React + Vite portfolio based on the supplied resume.

## 1. Run on your homelab

Requirements: Docker Engine and Docker Compose plugin.

```bash
unzip vishnu-cloud-devsecops-portfolio.zip
cd vishnu-cloud-devsecops-portfolio
docker compose up -d --build
```

Open `http://HOMELAB-LAN-IP:8080`.

To view logs:
```bash
docker compose logs -f portfolio
```

To update after editing:
```bash
docker compose up -d --build
```

## 2. Make it accessible from anywhere (recommended: Cloudflare Tunnel)

This avoids exposing your homelab IP or opening inbound router ports.

1. Own a domain and add it to Cloudflare.
2. In the Cloudflare dashboard, open **Zero Trust → Networks → Tunnels** and create a tunnel.
3. Choose the Docker connector and copy the tunnel token.
4. In the tunnel's **Public Hostname** configuration, add:
   - Subdomain: `www` (or your preferred name)
   - Domain: your domain
   - Service type: `HTTP`
   - URL: `portfolio:80` if the tunnel container shares the same Docker network, or use the compose setup below.
5. For a simple shared network setup, create a Docker network once:
   ```bash
   docker network create web
   ```
   Add `networks: [web]` to the `portfolio` service and attach `cloudflared` to the same `web` network. Then configure the tunnel service URL as `http://portfolio:80`.

Example tunnel service to add under `services` in `docker-compose.yml`:

```yaml
  cloudflared:
    image: cloudflare/cloudflared:latest
    container_name: vishnu-cloudflared
    restart: unless-stopped
    command: tunnel --no-autoupdate run --token ${CLOUDFLARE_TUNNEL_TOKEN}
    environment:
      - CLOUDFLARE_TUNNEL_TOKEN=${CLOUDFLARE_TUNNEL_TOKEN}
    depends_on:
      - portfolio
    networks:
      - web
```

For this example, add `networks: [web]` to `portfolio` and add this at the bottom of the compose file:

```yaml
networks:
  web:
    external: true
```

Create `.env` in the project directory:
```bash
cp .env.example .env
nano .env
```
Paste your tunnel token as the value. Keep `.env` private; never commit it or share it. Then run:
```bash
docker compose up -d
```

In Cloudflare's public hostname route, point your hostname to `http://portfolio:80`.

## 3. Resume PDF

The supplied resume is included as `public/Vishnu-Resume.pdf` and linked from the navigation. Replace it whenever you update your resume.

## 4. Customize

- Main page content: `src/main.jsx`
- Styling and responsive layout: `src/styles.css`
- Contact details and links: edit the values in `src/main.jsx`
- Resume: replace `public/Vishnu-Resume.pdf`

## Security notes

- Prefer Cloudflare Tunnel over router port-forwarding.
- Do not expose the Docker daemon, Proxmox UI, SSH, or other homelab services publicly.
- Keep the Cloudflare tunnel token in `.env`, not in source control.
- Use a separate Cloudflare Access policy if you ever make an admin/staging hostname; the public portfolio itself is intended to be public.
