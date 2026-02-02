# Use official Playwright image
FROM mcr.microsoft.com/playwright:v1.44.0-jammy

# Set working directory
WORKDIR /app

# Copy the app package and package-lock.json file
COPY package*.json ./

# Copy local directories to the current local directory of our docker image (/app)
COPY ./playwright ./playwright

# Install dependencies
RUN npm ci

EXPOSE 3000

# Run tests by default (you can override this in docker run)
CMD ["npx", "playwright", "test"]
