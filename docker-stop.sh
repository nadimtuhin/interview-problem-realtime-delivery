#!/bin/bash

echo "Stopping Delivery Tracker..."
docker-compose -f docker-compose.dev.yml down

echo ""
echo "Services stopped!"
echo ""
echo "To remove all data:"
echo "  docker-compose -f docker-compose.dev.yml down -v"
