FROM oven/bun:latest AS build

WORKDIR /app

COPY package*.json .

RUN bun install

COPY . .

EXPOSE 5173

RUN bun run build


## prod

FROM oven/bun:latest

WORKDIR /app

RUN bun install -g serve

COPY --from=build /app/dist ./dist

EXPOSE 3000

CMD ["serve","-s","dist","-l","3000"]