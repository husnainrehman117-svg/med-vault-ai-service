# MedVault AI Service (standalone)

Self-contained copy of `@medvault/ai` for **GitHub + Railway** deploy. No monorepo required.

Includes `packages/medvault-core` (workspace) for chain audit-log fetch and RPC config.

## Quick start (local)

```bash
cp .env.example .env
# Edit .env — set OPENAI_API_KEY if you want LLM extraction

npm ci
npm run build
npm run start
# GET http://127.0.0.1:3200/health
```

## Deploy to Railway

1. Create a **new GitHub repo** and push this folder (repo root = this folder).
2. Railway → **New Project** → Deploy from GitHub.
3. **Root directory:** leave empty (repo root).
4. Railway reads `railway.toml` automatically:
   - Build: `npm ci && npm run build`
   - Start: `npm run start`
5. Set variables:

```env
AI_SERVICE_PORT=${{PORT}}
OPENAI_API_KEY=sk-...
OPENAI_MODEL=gpt-4o-mini
SEPOLIA_RPC_URL=https://ethereum-sepolia-rpc.publicnode.com
VITE_SUBGRAPH_URL=https://api.studio.thegraph.com/query/...
```

6. Point your Vercel frontend:

```env
VITE_AI_SERVICE_URL=https://your-service.up.railway.app
```

## API routes

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/health` | Service status |
| `POST` | `/ai/extract-criteria` | PDF or text → trial criteria |
| `POST` | `/ai/audit-logs` | Anonymized audit funnel summary |
| `POST` | `/ai/validate-criteria` | JSON schema validation |

## Folder layout

```
medvault-ai-service/
  src/                      # AI service source
  packages/medvault-core/   # @medvault/core (contracts, audit fetch)
  package.json              # workspaces + build scripts
  railway.toml              # Railway build/start
  .env.example
```

## Sync from main MedVault repo

When the main repo `ai-service/` or `packages/medvault-core/` changes, re-copy:

- `src/` from `ai-service/src/`
- `packages/medvault-core/` from `packages/medvault-core/`
- Merge any dependency changes into root `package.json`
