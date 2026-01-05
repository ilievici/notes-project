#!/bin/sh

set -e

echo "Injecting runtime environment variables..."

envsubst < /usr/share/nginx/html/env.template.js \
  > /usr/share/nginx/html/env.js

exec "$@"
