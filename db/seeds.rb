# This file should ensure the existence of records required to run the application in every environment (production,
# development, test). The code here should be idempotent so that it can be executed at any point in every environment.
# The data can then be loaded with the bin/rails db:seed command (or created alongside the database with db:setup).

# Create demo products
puts "Creating demo products..."

Product.find_or_create_by!(name: "Wireless Headphones") do |product|
  product.description = "High-quality wireless headphones with noise cancellation"
  product.price = 99.99
end

Product.find_or_create_by!(name: "Smart Watch") do |product|
  product.description = "Feature-rich smartwatch with health tracking"
  product.price = 249.99
end

Product.find_or_create_by!(name: "Portable Speaker") do |product|
  product.description = "Waterproof Bluetooth speaker with amazing sound"
  product.price = 79.99
end

Product.find_or_create_by!(name: "USB-C Cable") do |product|
  product.description = "Fast charging USB-C cable (6ft)"
  product.price = 19.99
end

Product.find_or_create_by!(name: "Laptop Stand") do |product|
  product.description = "Ergonomic aluminum laptop stand"
  product.price = 49.99
end

puts "Created #{Product.count} products"
