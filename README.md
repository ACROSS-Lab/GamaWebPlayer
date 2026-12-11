# GamaWebPlayer

This repository establishes the connection between GAMA simulations and web browsers using MapLibre for simulation control and data visualization.

## Remote Access (ACROSS Lab Network)

A deployed containerized instance is hosted on the lab server for machines connected to the **ACROSS Lab** network:

- **URL**: `http://<LAB_SERVER_IP>:8080/`

## Local Development

To run the services directly on local machine without Docker:

1. Start a local **GAMA Server** (`-socket 1000`).

2. Go to `web_architecture/backend`, and run `npm install` to install the required back-end dependencies.

3. Create `web_architecture/backend/.env` from `.env.example` and update `GAMA_MODEL_PATH`, `GAMA_EXPERIMENT`, and `GAMA_PORT` (e.g. `1000`) to match local GAMA model and server port.

4. Run `npm run start:dev` to start the back-end server (default: `http://localhost:3000`).

5. Go to `web_architecture/frontend`, create `.env.local` from `.env.example`, and run `npm install` to install the required front-end dependencies.

6. Run `npm run dev` to start the front-end server.

7. Open a browser at **http://localhost:5173/** to access the web client. The client should now connect to the back end and the GAMA simulation.
