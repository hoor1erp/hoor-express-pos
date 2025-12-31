#!/bin/bash

# 🚀 HOOR ONE HYPERMARKET - Quick Deploy Script
# This script handles the complete deployment process

set -e  # Exit on any error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Docker is installed
check_docker() {
    if ! command -v docker &> /dev/null; then
        print_error "Docker is not installed. Please install Docker first."
        exit 1
    fi
    
    if ! command -v docker-compose &> /dev/null; then
        print_error "Docker Compose is not installed. Please install Docker Compose first."
        exit 1
    fi
    
    print_success "Docker and Docker Compose are installed"
}

# Setup environment
setup_environment() {
    print_status "Setting up environment..."
    
    # Copy production environment if it doesn't exist
    if [ ! -f .env ]; then
        cp .env.production .env
        print_warning "Created .env file from .env.production"
        print_warning "Please customize .env with your actual business details"
    else
        print_status ".env file already exists, skipping creation"
    fi
    
    # Create required directories
    mkdir -p ssl
    mkdir -p backups
    mkdir -p data
    
    # Set permissions
    chmod 755 ssl backups data
}

# Build and start services
deploy() {
    print_status "Building and starting HOOR ONE POS system..."
    
    # Build the application
    print_status "Building Docker image..."
    docker-compose build --no-cache
    
    # Start services
    print_status "Starting services..."
    docker-compose up -d
    
    # Wait for services to be ready
    print_status "Waiting for services to be ready..."
    sleep 10
    
    # Check health
    if curl -f http://localhost/health > /dev/null 2>&1; then
        print_success "✅ HOOR ONE POS system is running!"
        print_success "🌐 Access your POS system at: http://localhost"
        print_success "📊 Monitoring dashboard at: http://localhost:3000 (Grafana)"
        print_success "🔧 Traefik dashboard at: http://localhost:8080"
    else
        print_error "❌ System failed to start properly"
        docker-compose logs
        exit 1
    fi
}

# Show status
show_status() {
    print_status "📊 HOOR ONE POS System Status:"
    echo
    docker-compose ps
    echo
    print_status "🌐 Access Points:"
    echo "  • Main POS System: http://localhost"
    echo "  • Grafana Dashboard: http://localhost:3000"
    echo "  • Traefik Dashboard: http://localhost:8080"
    echo "  • Prometheus: http://localhost:9090"
    echo
    print_status "📁 Important Files:"
    echo "  • Configuration: .env"
    echo "  • SSL Certificates: ./ssl/"
    echo "  • Backups: ./backups/"
    echo "  • Logs: docker-compose logs"
}

# Backup data
backup_data() {
    print_status "Creating backup..."
    
    BACKUP_FILE="backup-$(date +%Y%m%d-%H%M%S).tar.gz"
    
    # Backup data and configuration
    tar -czf "backups/$BACKUP_FILE" .env docker-compose.yml data/
    
    print_success "Backup created: $BACKUP_FILE"
}

# Stop services
stop_services() {
    print_status "Stopping HOOR ONE POS system..."
    docker-compose down
    print_success "Services stopped"
}

# Clean up
cleanup() {
    print_status "Cleaning up Docker resources..."
    docker-compose down -v
    docker system prune -f
    print_success "Cleanup complete"
}

# Main menu
show_menu() {
    echo
    echo "🏪 HOOR ONE HYPERMARKET - POS System Deployment"
    echo "================================================"
    echo "1) Quick Deploy (Recommended)"
    echo "2) Setup Environment Only"
    echo "3) Show System Status"
    echo "4) Create Backup"
    echo "5) Stop Services"
    echo "6) Complete Cleanup"
    echo "7) View Logs"
    echo "0) Exit"
    echo
}

# Main execution
main() {
    print_status "🚀 Starting HOOR ONE POS System Deployment..."
    
    # Check if no arguments provided, show menu
    if [ $# -eq 0 ]; then
        while true; do
            show_menu
            read -p "Choose an option (0-7): " choice
            
            case $choice in
                1)
                    check_docker
                    setup_environment
                    deploy
                    show_status
                    break
                    ;;
                2)
                    check_docker
                    setup_environment
                    print_success "Environment setup complete"
                    break
                    ;;
                3)
                    show_status
                    ;;
                4)
                    backup_data
                    ;;
                5)
                    stop_services
                    ;;
                6)
                    read -p "Are you sure you want to clean up everything? (y/N): " confirm
                    if [[ $confirm =~ ^[Yy]$ ]]; then
                        cleanup
                    fi
                    ;;
                7)
                    print_status "📋 Recent logs:"
                    docker-compose logs --tail=50
                    ;;
                0)
                    print_status "Goodbye! 👋"
                    exit 0
                    ;;
                *)
                    print_error "Invalid option. Please choose 0-7."
                    ;;
            esac
        done
    else
        # Handle command line arguments
        case $1 in
            "deploy"|"start")
                check_docker
                setup_environment
                deploy
                ;;
            "stop")
                stop_services
                ;;
            "status")
                show_status
                ;;
            "backup")
                backup_data
                ;;
            "cleanup")
                cleanup
                ;;
            "logs")
                docker-compose logs --tail=50
                ;;
            *)
                print_error "Unknown command: $1"
                echo "Available commands: deploy, stop, status, backup, cleanup, logs"
                exit 1
                ;;
        esac
    fi
}

# Run main function
main "$@"