# Docker

Create a `.env` file from `.env.example`, then run:

```bash
docker compose up --build
```

After the API starts, run migrations inside the API container:

```bash
docker compose exec api npx prisma migrate dev
```
