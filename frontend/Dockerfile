# ────────────────────────────────────────────
#  TaskFlow — Frontend Dockerfile
#  Base: nginx:alpine (tiny, production-ready)
# ────────────────────────────────────────────

FROM nginx:alpine

LABEL maintainer="your-email@example.com"
LABEL description="TaskFlow frontend container"
LABEL version="1.0.0"

# Remove default nginx static assets
RUN rm -rf /usr/share/nginx/html/*

# Copy our app into the nginx web root
COPY index.html /usr/share/nginx/html/index.html

# Copy custom nginx config
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose HTTP port
EXPOSE 80

# Health check — ensures the container reports healthy in orchestration
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD wget --quiet --tries=1 --spider http://localhost/ || exit 1

# Nginx runs in foreground (keeps container alive)
CMD ["nginx", "-g", "daemon off;"]
