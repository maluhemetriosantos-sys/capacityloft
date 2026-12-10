# Capacity Loft

- `frontend/`: site estático (HTML, CSS, JS)
- `backend/`: Strapi 5 (conteúdos e mensagens de contacto), SQLite

## Arrancar

Requer Node 22 ou superior.

```bash
cd backend
npm install
cp .env.example .env    # trocar os valores "toBeModified" por segredos aleatórios
npm run develop         # http://localhost:1337/admin (criar o administrador na 1.ª vez)
```

Noutro terminal:

```bash
npx serve frontend -l 8080
```

O site lê a API em `http://localhost:1337`. Com o Strapi desligado mostra o conteúdo estático.
