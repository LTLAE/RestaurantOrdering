# Stage 1: Build dependencies
FROM python:3.9-slim as dependencies

WORKDIR /app

# Copy only requirements first for better caching
COPY requirements.txt .

# Install Python dependencies
RUN pip install --no-cache-dir -r requirements.txt

# Stage 2: Runtime
FROM python:3.9-slim as runtime

WORKDIR /app

# Copy installed packages from dependencies stage
COPY --from=dependencies /usr/local/lib/python3.9/site-packages /usr/local/lib/python3.9/site-packages
COPY --from=dependencies /usr/local/bin /usr/local/bin

# Copy application code
COPY . /app

# Create dish_images directory
RUN mkdir -p dish_images

# Environment variable
ENV PYTHONUNBUFFERED=1

# Expose ports
EXPOSE 5000

# Run when start
CMD ["python", "main.py"]