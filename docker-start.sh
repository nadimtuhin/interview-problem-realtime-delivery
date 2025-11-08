#!/bin/bash

echo "Starting Delivery Tracker..."
echo ""

# Check if .env exists in backend
if [ ! -f backend/.env ]; then
    echo "Creating .env file from .env.example..."
    cp backend/.env.example backend/.env
fi

# Start services
echo "Starting Docker containers..."
docker-compose -f docker-compose.dev.yml up -d

echo ""
echo "Services started!"
echo ""
echo "Frontend: http://localhost:5173"
echo "Backend:  http://localhost:3001"
echo ""
echo "Wait 30 seconds for services to initialize, then run:"
echo "  docker-compose exec backend npm run seed"
echo ""
echo "To view logs:"
echo "  docker-compose logs -f"
echo ""
echo "To stop services:"
echo "  ./docker-stop.sh"
