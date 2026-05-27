# ────────────────────────────────────────────────────
#  TaskFlow — Backend API Dockerfile
#  Multi-stage build: deps → production image
# ────────────────────────────────────────────────────

# ── Stage 1: Install dependencies ───────────────────
FROM node:18-alpine AS deps

WORKDIR /app

# Copy package files only (layer-cache optimisation)
COPY package*.json ./

# Install ONLY production deps
RUN npm install --omit=dev

# ── Stage 2: Production image ────────────────────────
FROM node:18-alpine AS production

WORKDIR /app

# Non-root user for security
RUN addgroup -S taskflow && adduser -S taskflow -G taskflow

# Copy installed node_modules from deps stage
COPY --from=deps /app/node_modules ./node_modules

# Copy application source
COPY server.js ./

# Set ownership
RUN chown -R taskflow:taskflow /app

USER taskflow

EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget --quiet --tries=1 --spider http://localhost:3000/health || exit 1

CMD ["node", "server.js"]
