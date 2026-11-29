# Stage 1: Build War-Room UI (React + Vite + TypeScript)
FROM node:20-slim AS ui-builder
WORKDIR /app/war-room-ui
COPY war-room-ui/package*.json ./
RUN npm ci
COPY war-room-ui/ ./
RUN npm run build

# Stage 2: Build Rust Axum Gateway
FROM rust:slim-bookworm AS rust-builder
WORKDIR /app
COPY Cargo.toml Cargo.lock ./
COPY shared ./shared
COPY crates ./crates
RUN cargo build --release --bin gateway

# Stage 3: Minimal Runtime Image
FROM debian:bookworm-slim
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates && rm -rf /var/lib/apt/lists/*
WORKDIR /app

COPY --from=rust-builder /app/target/release/gateway /app/gateway
COPY --from=ui-builder /app/war-room-ui/dist /app/war-room-ui/dist

RUN mkdir -p /app/data

ENV NIGHTHAWK_UI_DIST=/app/war-room-ui/dist
ENV NIGHTHAWK_DATA_DIR=/app/data
ENV PORT=8080

EXPOSE 8080
CMD ["/app/gateway"]
