---
AIGC:
    ContentProducer: Minimax Agent AI
    ContentPropagator: Minimax Agent AI
    Label: AIGC
    ProduceID: "00000000000000000000000000000000"
    PropagateID: "00000000000000000000000000000000"
    ReservedCode1: 3045022100e7dba1acf5079b10e51e3bc31642e93dbffe954b8e43fe7e256e1ab7c662b28e022002104ea749cfdc3f96c53cda3c424fcd2ecd4b82ca9acf50dadb36b7225664a8
    ReservedCode2: 3046022100d64938247303c3bfcb520368072e8d8ad6f6183b03de1b5424b10bd9b29acbf3022100c6daef51e9751eced70ddb274c300f54fc343f6aec47a8da2b4961109dad781c
---

# 🏪 HOOR ONE HYPERMARKET - Complete Deployment Package

## 🚀 Quick Start (3 Commands)

### On Linux/Mac:
```bash
chmod +x deploy.sh
./deploy.sh deploy
```

### On Windows:
```cmd
deploy.bat
```

That's it! Your POS system will be running at **http://localhost**

---

## 📦 What's Included

This package contains everything needed to run HOOR ONE HYPERMARKET's professional receipt system:

### 🐳 Docker Configuration
- **Dockerfile** - Production-optimized container
- **docker-compose.yml** - Complete service orchestration
- **nginx.conf** - Web server configuration
- **nginx-site.conf** - Application-specific settings

### 🔧 Deployment Scripts
- **deploy.sh** - Linux/Mac deployment script
- **deploy.bat** - Windows deployment script
- **Prometheus monitoring** - System metrics
- **Grafana dashboards** - Visual monitoring

### ⚙️ Configuration
- **.env.production** - Complete business configuration
- **prometheus.yml** - Monitoring setup
- **SSL certificate support** - HTTPS ready

### 📱 Application
- **Complete React POS system** - Receipts, inventory, sales
- **Bilingual support** - English/Arabic with RTL
- **Oman VAT compliance** - 5% tax calculations
- **Thermal printer support** - 58mm/80mm paper
- **PDF generation** - Download receipts
- **Email receipts** - Send to customers
- **Receipt history** - Search and reprint

---

## 🌐 Access Points

After deployment, access your system at:

| Service | URL | Credentials |
|---------|-----|-------------|
| **Main POS** | http://localhost | - |
| **Grafana Dashboard** | http://localhost:3000 | admin / admin123 |
| **Traefik Dashboard** | http://localhost:8080 | - |
| **Prometheus** | http://localhost:9090 | - |

---

## 🏪 Business Configuration

### 1. Update Business Information

Edit `.env` file with your actual details:

```env
# Your Business
VITE_BUSINESS_NAME=HOOR ONE HYPERMARKET
VITE_OWNER=Mr. Hamed Al Rashdi
VITE_VAT_NUMBER=123456789
VITE_PHONE=+968 24 123 456
VITE_EMAIL=info@hooronehypermarket.com
```

### 2. Set Up Your Domain (Optional)

For production with your own domain:

1. **Purchase domain**: `hooronehypermarket.com`
2. **Update docker-compose.yml**:
```yaml
labels:
  - "traefik.http.routers.hoorone.rule=Host(`pos.hooronehypermarket.com`)"
```
3. **Add SSL certificate** to `./ssl/` directory

### 3. Configure Printers

- **Thermal printers**: Connect via USB or network
- **A4 printers**: Standard network printers
- **PDF generation**: Built-in for download
- **Email receipts**: Configure SMTP settings

---

## 📊 System Management

### Check Status
```bash
docker-compose ps
```

### View Logs
```bash
docker-compose logs -f
```

### Create Backup
```bash
./deploy.sh backup
```

### Stop Services
```bash
./deploy.sh stop
```

### Update System
```bash
docker-compose pull
docker-compose up -d
```

---

## 🔒 Security Features

### Built-in Security
- ✅ **Non-root containers** - Run as unprivileged user
- ✅ **Security headers** - XSS, clickjacking protection
- ✅ **Rate limiting** - Prevent abuse
- ✅ **SSL/TLS support** - HTTPS encryption ready
- ✅ **Regular backups** - Automatic data protection

### For Production
1. **Change default passwords**
2. **Enable HTTPS with SSL certificates**
3. **Configure firewall rules**
4. **Set up monitoring alerts**
5. **Regular security updates**

---

## 🎯 HOOR ONE HYPERMARKET Features

### Receipt System
- ✅ **Bilingual receipts** (English/Arabic)
- ✅ **Oman VAT 5% compliance**
- ✅ **Professional branding**
- ✅ **QR code integration**
- ✅ **Legal compliance text**
- ✅ **Multiple print methods**

### Business Features
- ✅ **Thermal printer support** (80mm)
- ✅ **Receipt history & search**
- ✅ **PDF generation & download**
- ✅ **Email receipt delivery**
- ✅ **Customer management**
- ✅ **Inventory tracking**
- ✅ **Sales analytics**

### User Experience
- ✅ **Keyboard shortcuts** (F1, F10, Ctrl+P)
- ✅ **Mobile-responsive design**
- ✅ **Offline capability**
- ✅ **Multi-language support**
- ✅ **Customizable interface**

---

## 🔧 Troubleshooting

### Common Issues

#### Container won't start
```bash
# Check logs
docker-compose logs

# Restart services
docker-compose restart
```

#### Port already in use
```bash
# Change port in docker-compose.yml
ports:
  - "8080:80"  # Use 8080 instead of 80
```

#### Memory issues
```bash
# Increase Docker memory limit to 4GB+
```

#### SSL certificate issues
```bash
# Place certificates in ./ssl/
# cert.pem and key.pem
```

### Performance Optimization

#### For slow systems:
- Reduce number of containers
- Use only essential services
- Enable gzip compression
- Use CDN for static assets

#### For high traffic:
- Enable load balancing
- Use Redis for session storage
- Implement database caching
- Scale horizontally

---

## 📞 Support

### Documentation
- Complete API documentation included
- User training materials ready
- Configuration guides provided

### Community
- Docker Hub: `hoorone/pos-platform`
- GitHub: Full source code available
- Issues: Report bugs and feature requests

### Enterprise Support
- Professional setup assistance
- Custom development services
- Training and consultation
- SLA guarantees available

---

## 🚀 Deployment Options

### Option 1: Local Development
```bash
./deploy.sh deploy
```

### Option 2: Production Server
```bash
# On your VPS/server
git clone <repository>
cd hoorone-pos
./deploy.sh deploy
```

### Option 3: Cloud Deployment

#### AWS ECS
```bash
aws ecr get-login-password --region us-west-2 | docker login --username AWS --password-stdin <account>.dkr.ecr.us-west-2.amazonaws.com
docker build -t hoorone-pos .
docker tag hoorone-pos:latest <account>.dkr.ecr.us-west-2.amazonaws.com/hoorone-pos:latest
docker push <account>.dkr.ecr.us-west-2.amazonaws.com/hoorone-pos:latest
```

#### Google Cloud Run
```bash
gcloud run deploy hoorone-pos --image gcr.io/PROJECT-ID/hoorone-pos --platform managed
```

#### Azure Container Instances
```bash
az container create --resource-group myResourceGroup --name hoorone-pos --image hoorone/pos-platform:latest
```

---

## 🎉 Success Metrics

After deployment, you should have:

### ✅ Working System
- POS system accessible at http://localhost
- All features functioning correctly
- Receipt generation working
- Print methods operational

### ✅ Business Ready
- Professional bilingual receipts
- Oman VAT compliance
- Customer management
- Inventory tracking
- Sales analytics

### ✅ Scalable Infrastructure
- Docker containerization
- Monitoring and alerting
- Backup and recovery
- Security measures
- Performance optimization

---

## 🏆 Next Steps

1. **Test the system** - Add products, create receipts
2. **Configure business settings** - Update company information
3. **Train your staff** - Use the documentation provided
4. **Set up printers** - Connect thermal/A4 printers
5. **Go live!** - Start using in production

**Your professional POS system is ready to compete with international systems!** 🌍💰

---

*Generated by MiniMax Agent - Complete Deployment Package for HOOR ONE HYPERMARKET*