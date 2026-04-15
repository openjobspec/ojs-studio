# OJS Replay Studio — Operations Guide

## Deployment

### Development

```bash
npm run dev    # Vite dev server on http://localhost:5173
```

### Production

```bash
npm run build    # Output to dist/
npm run preview  # Preview production build
```

### Docker

```dockerfile
FROM node:20-slim AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
```

## Configuration

| Environment Variable | Default | Description |
|---------------------|---------|-------------|
| `VITE_OJS_API_URL` | `http://localhost:8080` | OJS server URL |
| `VITE_STUDIO_PORT` | `5173` | Dev server port |

## Monitoring

### Health Check

The Studio serves a static SPA. Health is determined by HTTP 200 on `/`.

### Metrics

P1 prototype does not emit metrics. Planned:
- `studio.sessions.active` — Active replay sessions
- `studio.replay.duration_ms` — Shadow replay duration
- `studio.divergences.total` — Total divergences detected

## Security

- Studio runs client-side only; no server-side state
- Trace data stays in the browser unless explicitly exported
- Source maps may contain file paths — review before sharing

## Troubleshooting

| Symptom | Cause | Fix |
|---------|-------|-----|
| Blank page | Build not run | Run `npm run build` |
| No trace data | Recorder not attached | Add recorder to handler |
| Source not highlighted | Missing source map | Call `attachSourceMap()` |
