#!/usr/bin/env bash
set -e

cd pokeapi
source .venv/bin/activate
make migrate
make build-db
mv db.sqlite3 ../prisma-sqlite
cd ../prisma-sqlite
sqlite3 db.sqlite3 < preprocess.sql
cd ..
bun run ./scripts/buildMetagameFormats.ts
cd prisma-sqlite
pnpm prisma db pull --schema=./prisma-sqlite/schema.prisma --config=./prisma-sqlite/prisma.config.js
sed -i '' 's/Unsupported("bool")/Boolean/g' schema.prisma
sed -i '' -E 's/Unsupported\("(smallint|integer)( unsigned)?"\)/Int/g' schema.prisma
pnpm prisma generate --schema=./prisma-sqlite/schema.prisma
cd ..
bun run ./src/refreshGraph.ts
