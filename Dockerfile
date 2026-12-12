# Use the official PHP image with Apache
FROM php:8.1-apache

# Enable Apache mod_rewrite for clean URLs
RUN a2enmod rewrite

# Install required PHP extensions (you can add more if needed)
RUN docker-php-ext-install pdo pdo_mysql

# Set up the working directory for the PHP code
WORKDIR /var/www/html

# Copy your PHP application code into the container
COPY src/ /var/www/html/

# Copy PHP.ini
COPY php.ini /usr/local/etc/php/

# Expose port 80 to access the web server
EXPOSE 80