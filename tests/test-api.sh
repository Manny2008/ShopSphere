#!/bin/bash
set -e

echo "Testing ShopSphere backend..."

health=$(curl -s http://localhost:8080/healthz)
echo "$health" | grep -q healthy
echo "PASS: Health endpoint"

products=$(curl -s http://localhost:8080/api/products)
echo "$products" | grep -q "Wireless Headphones"
echo "$products" | grep -q "Smart Watch"
echo "$products" | grep -q "Running Shoes"
echo "$products" | grep -q "Backpack"
echo "PASS: Product API"

status=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:8080/)
[ "$status" = "200" ]
echo "PASS: Storefront HTTP 200"

echo "All local tests passed."
