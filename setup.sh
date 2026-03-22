#!/bin/bash

# UkrMarket Setup Script

echo "🇺🇦 UkrMarket Setup"
echo "===================="

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed"
    echo "📥 Download from: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js $(node --version) detected"

# Install frontend dependencies
echo ""
echo "📦 Installing frontend dependencies..."
cd frontend
npm install

if [ $? -eq 0 ]; then
    echo "✅ Frontend dependencies installed"
else
    echo "❌ Failed to install frontend dependencies"
    exit 1
fi

# Build frontend for GitHub Pages
echo ""
echo "🔨 Building frontend..."
npm run build

if [ $? -eq 0 ]; then
    echo "✅ Frontend built successfully"
    echo ""
    echo "🎉 Setup complete!"
    echo ""
    echo "📝 Next steps:"
    echo "1. Push to GitHub - git push origin main"
    echo "2. GitHub Actions will automatically deploy to GitHub Pages"
    echo "3. Your site will be available at: https://GeraNet.github.io/Ukrmarket/"
    echo ""
    echo "🚀 For local development:"
    echo "   npm start"
else
    echo "❌ Build failed"
    exit 1
fi
