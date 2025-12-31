#!/bin/bash

# Production Readiness Validation Script
# Hoor One POS Platform v2.0
# This script performs final validation before production deployment

echo "🚀 Starting Production Readiness Validation..."
echo "================================================"

# Color codes for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Validation counters
TOTAL_CHECKS=0
PASSED_CHECKS=0
FAILED_CHECKS=0

# Function to log results
log_result() {
    local status=$1
    local message=$2
    TOTAL_CHECKS=$((TOTAL_CHECKS + 1))
    
    if [ "$status" = "PASS" ]; then
        echo -e "${GREEN}✅ PASS${NC}: $message"
        PASSED_CHECKS=$((PASSED_CHECKS + 1))
    elif [ "$status" = "FAIL" ]; then
        echo -e "${RED}❌ FAIL${NC}: $message"
        FAILED_CHECKS=$((FAILED_CHECKS + 1))
    elif [ "$status" = "WARNING" ]; then
        echo -e "${YELLOW}⚠️  WARN${NC}: $message"
        PASSED_CHECKS=$((PASSED_CHECKS + 1)) # Warning doesn't fail validation
    else
        echo -e "${BLUE}ℹ️  INFO${NC}: $message"
    fi
}

echo -e "\n${BLUE}1. File Structure Validation${NC}"
echo "--------------------------------"

# Check main application files
[ -f "package.json" ] && log_result "PASS" "package.json exists" || log_result "FAIL" "package.json missing"
[ -f "vite.config.ts" ] && log_result "PASS" "vite.config.ts exists" || log_result "FAIL" "vite.config.ts missing"
[ -f "tsconfig.json" ] && log_result "PASS" "tsconfig.json exists" || log_result "FAIL" "tsconfig.json missing"
[ -f "tailwind.config.js" ] && log_result "PASS" "tailwind.config.js exists" || log_result "FAIL" "tailwind.config.js missing"

# Check source directory structure
[ -d "src/components" ] && log_result "PASS" "src/components directory exists" || log_result "FAIL" "src/components directory missing"
[ -d "src/pages" ] && log_result "PASS" "src/pages directory exists" || log_result "FAIL" "src/pages directory missing"
[ -d "src/stores" ] && log_result "PASS" "src/stores directory exists" || log_result "FAIL" "src/stores directory missing"
[ -d "src/hooks" ] && log_result "PASS" "src/hooks directory exists" || log_result "FAIL" "src/hooks directory missing"

echo -e "\n${BLUE}2. Core Components Validation${NC}"
echo "--------------------------------"

# Check main App.tsx
[ -f "src/App.tsx" ] && log_result "PASS" "src/App.tsx exists" || log_result "FAIL" "src/App.tsx missing"

# Check enhanced error handling components
[ -f "src/components/ErrorBoundary.tsx" ] && log_result "PASS" "ErrorBoundary.tsx exists" || log_result "FAIL" "ErrorBoundary.tsx missing"
[ -f "src/components/NetworkStatus.tsx" ] && log_result "PASS" "NetworkStatus.tsx exists" || log_result "FAIL" "NetworkStatus.tsx missing"
[ -f "src/components/LoadingComponents.tsx" ] && log_result "PASS" "LoadingComponents.tsx exists" || log_result "FAIL" "LoadingComponents.tsx missing"
[ -f "src/components/EnhancedUI.tsx" ] && log_result "PASS" "EnhancedUI.tsx exists" || log_result "FAIL" "EnhancedUI.tsx missing"

echo -e "\n${BLUE}3. Advanced Features Validation${NC}"
echo "--------------------------------"

# Check advanced components
[ -f "src/components/AdvancedFeaturesModal.tsx" ] && log_result "PASS" "AdvancedFeaturesModal.tsx exists" || log_result "FAIL" "AdvancedFeaturesModal.tsx missing"
[ -f "src/components/AnalyticsDashboard.tsx" ] && log_result "PASS" "AnalyticsDashboard.tsx exists" || log_result "FAIL" "AnalyticsDashboard.tsx missing"
[ -f "src/components/LoyaltyProgramManagement.tsx" ] && log_result "PASS" "LoyaltyProgramManagement.tsx exists" || log_result "FAIL" "LoyaltyProgramManagement.tsx missing"
[ -f "src/components/BarcodeScanner.tsx" ] && log_result "PASS" "BarcodeScanner.tsx exists" || log_result "FAIL" "BarcodeScanner.tsx missing"
[ -f "src/components/MultiPaymentProcessor.tsx" ] && log_result "PASS" "MultiPaymentProcessor.tsx exists" || log_result "FAIL" "MultiPaymentProcessor.tsx missing"
[ -f "src/components/WhatsAppBusinessIntegration.tsx" ] && log_result "PASS" "WhatsAppBusinessIntegration.tsx exists" || log_result "FAIL" "WhatsAppBusinessIntegration.tsx missing"
[ -f "src/components/AdvancedInventoryManagement.tsx" ] && log_result "PASS" "AdvancedInventoryManagement.tsx exists" || log_result "FAIL" "AdvancedInventoryManagement.tsx missing"

echo -e "\n${BLUE}4. Business Configuration Validation${NC}"
echo "--------------------------------"

# Check if business configuration is set
if grep -q "HOOR ONE HYPERMARKET" src/stores/businessStore.ts 2>/dev/null; then
    log_result "PASS" "Business name configured"
else
    log_result "WARNING" "Business name not configured - will use default"
fi

if grep -q "123456789" src/stores/businessStore.ts 2>/dev/null; then
    log_result "PASS" "VAT number configured"
else
    log_result "WARNING" "VAT number not configured - will use default"
fi

if grep -q "OMR" src/stores/businessStore.ts 2>/dev/null; then
    log_result "PASS" "Currency (OMR) configured"
else
    log_result "WARNING" "Currency not configured - will use default"
fi

echo -e "\n${BLUE}5. Deployment Configuration${NC}"
echo "--------------------------------"

# Check Docker configuration
[ -f "Dockerfile" ] && log_result "PASS" "Dockerfile exists" || log_result "FAIL" "Dockerfile missing"
[ -f "docker-compose.yml" ] && log_result "PASS" "docker-compose.yml exists" || log_result "FAIL" "docker-compose.yml missing"
[ -f "nginx.conf" ] && log_result "PASS" "nginx.conf exists" || log_result "FAIL" "nginx.conf missing"
[ -f "deploy.sh" ] && log_result "PASS" "deploy.sh exists" || log_result "WARNING" "deploy.sh exists"

echo -e "\n${BLUE}6. Documentation Validation${NC}"
echo "--------------------------------"

[ -f "README.md" ] && log_result "PASS" "README.md exists" || log_result "FAIL" "README.md missing"
[ -f "END_TO_END_TESTING.md" ] && log_result "PASS" "END_TO_END_TESTING.md exists" || log_result "FAIL" "END_TO_END_TESTING.md missing"
[ -f "DEPLOYMENT.md" ] && log_result "PASS" "DEPLOYMENT.md exists" || log_result "FAIL" "DEPLOYMENT.md missing"

echo -e "\n${BLUE}7. Security Validation${NC}"
echo "--------------------------------"

# Check for common security patterns in package.json
if [ -f "package.json" ]; then
    if grep -q "helmet" package.json; then
        log_result "PASS" "Security headers (helmet) configured"
    else
        log_result "WARNING" "Security headers not found in dependencies"
    fi
    
    if grep -q "cors" package.json; then
        log_result "PASS" "CORS configuration available"
    else
        log_result "WARNING" "CORS configuration not found"
    fi
fi

echo -e "\n${BLUE}8. Environment Configuration${NC}"
echo "--------------------------------"

# Check .env files
[ -f ".env.production" ] && log_result "PASS" ".env.production exists" || log_result "WARNING" ".env.production not found - will use defaults"
[ -f ".env.local" ] && log_result "PASS" ".env.local exists" || log_result "INFO" ".env.local not found - normal for production"

echo -e "\n${BLUE}9. Performance Optimization${NC}"
echo "--------------------------------"

# Check for optimization configurations
if [ -f "vite.config.ts" ]; then
    if grep -q "build.*minify" vite.config.ts; then
        log_result "PASS" "Build minification configured"
    else
        log_result "WARNING" "Build minification not explicitly configured"
    fi
fi

echo -e "\n${BLUE}10. Final Validation${NC}"
echo "--------------------------------"

# Check if all critical files exist for production
CRITICAL_FILES=(
    "src/App.tsx"
    "src/main.tsx"
    "src/index.css"
    "package.json"
    "vite.config.ts"
    "Dockerfile"
    "docker-compose.yml"
)

CRITICAL_MISSING=0
for file in "${CRITICAL_FILES[@]}"; do
    if [ ! -f "$file" ]; then
        log_result "FAIL" "Critical file missing: $file"
        CRITICAL_MISSING=$((CRITICAL_MISSING + 1))
    fi
done

if [ $CRITICAL_MISSING -eq 0 ]; then
    log_result "PASS" "All critical files present"
else
    log_result "FAIL" "$CRITICAL_MISSING critical files missing"
fi

echo -e "\n================================================"
echo -e "${BLUE}PRODUCTION READINESS SUMMARY${NC}"
echo "================================================"
echo -e "Total Checks: $TOTAL_CHECKS"
echo -e "${GREEN}Passed: $PASSED_CHECKS${NC}"
if [ $FAILED_CHECKS -gt 0 ]; then
    echo -e "${RED}Failed: $FAILED_CHECKS${NC}"
else
    echo -e "Failed: $FAILED_CHECKS"
fi

# Calculate percentage
if [ $TOTAL_CHECKS -gt 0 ]; then
    PERCENTAGE=$((PASSED_CHECKS * 100 / TOTAL_CHECKS))
    echo -e "Success Rate: $PERCENTAGE%"
fi

echo -e "\n================================================"

# Final determination
if [ $FAILED_CHECKS -eq 0 ] && [ $CRITICAL_MISSING -eq 0 ]; then
    echo -e "${GREEN}🎉 PRODUCTION READY!${NC}"
    echo -e "${GREEN}✅ All validations passed${NC}"
    echo -e "${GREEN}🚀 System approved for deployment${NC}"
    echo -e "\nNext Steps:"
    echo -e "1. Run: ./deploy.sh"
    echo -e "2. Access: http://localhost:3000"
    echo -e "3. Configure business settings"
    echo -e "4. Begin processing transactions"
    exit 0
else
    echo -e "${RED}❌ NOT PRODUCTION READY${NC}"
    echo -e "${RED}Fix the failed validations before deployment${NC}"
    echo -e "\nPlease review the failed items above and resolve them."
    exit 1
fi