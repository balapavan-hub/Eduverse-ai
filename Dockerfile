# Base Image: Use Node with pre-installed Python (for STEM and AI analyzers)
FROM nikolaik/python-nodejs:python3.11-nodejs20-slim

# Set working directory inside container
WORKDIR /usr/src/app

# Install system dependencies (for building Python packages and compiling native dependencies)
RUN apt-get update && apt-get install -y \
    build-essential \
    ffmpeg \
    && rm -rf /var/lib/apt/lists/*

# Copy package descriptors
COPY package*.json ./

# Install Node dependencies
RUN npm ci

# Copy full application code (including tsconfig)
COPY . .

# Install Python requirements via pip
# (Ensuring python scripts like SymPy calculators run)
RUN pip install sympy natural string-similarity deepface opencv-python mtcnn

# Compile TypeScript
RUN npm run build

# Expose backend port
EXPOSE 5000

# Set production environment variables
ENV NODE_ENV=production
ENV PORT=5000

# Start server
CMD ["node", "dist/index.js"]
