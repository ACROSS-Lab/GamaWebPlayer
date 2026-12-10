## Folder structure

*frontend*: using Vite bundler and MapLibre for GAMA simulation data visualization.

*backend*: using NestJS back-end and the typescript library `gama.clients` for GAMA connection.

---
### Notes

1. GAMA models
This client architecture can also be applied for other GAMA mobility models with a few modification in species declaration:

- **Aspect attributes**: Instead of setting properties directly in the `aspect` (example: `color, wireframe...`),  there should be variables for them which then are called in `aspect` instead.
- **Layer order**: To ensure the species appear in a correct order on the client, add this list in the `global{}` section of the model specifying their names inside (the latter will appear on top): `list<string>  species_list  <- [...];`
- **Dynamic species**:  Add this attribute `bool  moveInClient  <-  true;` to species that are updated over time.


2. Docker setup
-  **Configure `.env.compose`**: 
	- `cp .env.compose.example .env.compose`.
	- Set `GAMA_MODELS_DIR` to the local directory of GAMA projects.
	- Set `PUBLISH_HOST=127.0.0.1` for local test, or `PUBLISH_HOST=0.0.0.0` to allow access from other devices on the network.
-  **Build & start**: `docker compose --env-file .env.compose up -d --build`
-  **Check BE logs**: `docker compose --env-file .env.compose logs -f backend gama`
-  **Open the web app**:
	-   **On the host machine**: `http://localhost:8080`.
    -   **From another computer on the network**: `http://<SERVER_LAN_IP>:8080`.
-  **Update deployment**: `git pull && docker compose --env-file .env.compose up -d --build --remove-orphans`
