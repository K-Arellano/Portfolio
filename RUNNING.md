# Running the Portfolio App

Laravel + FrankenPHP + Inertia.js + React stack.

## Requirements

| Requirement | Version |
|---|---|
| PHP | 8.2+ |
| Composer | 2.x |
| Node.js | 18+ (22 recommended) |
| npm | 10+ |

> The `frankenphp` binary is already included in the project root — no separate installation needed.

## First-Time Setup

Run these once after cloning:

```bash
cd laravel-app

# Install PHP dependencies
composer install

# Install Node dependencies
npm install

# Create environment file and generate app key
cp .env.example .env
php artisan key:generate

# Build frontend assets
npm run build
```

## Running in Development

You need two terminals running at the same time.

**Terminal 1 — Laravel + FrankenPHP:**
```bash
cd laravel-app
php artisan octane:start --server=frankenphp --port=8000
```

**Terminal 2 — Vite (hot reload):**
```bash
cd laravel-app
npm run dev
```

Then open **http://127.0.0.1:8000** in your browser.

## Running in Production

Only one command needed — Vite assets are pre-built:

```bash
cd laravel-app

# Build assets
npm run build

# Start server
php artisan octane:start --server=frankenphp --port=8000
```

## Stopping the Servers

Press `Ctrl+C` in each terminal, or if running in the background:

```bash
# Find and kill the processes
pkill -f "octane:start"
pkill -f "vite"
```

## Project Structure

```
laravel-app/
├── app/Http/Controllers/
│   └── ContactController.php       # handles contact form submission
├── resources/
│   ├── js/
│   │   ├── app.jsx                 # Inertia + React entry point
│   │   └── Pages/
│   │       └── Home.jsx            # main portfolio page (React)
│   ├── css/app.css                 # app-level styles
│   └── views/app.blade.php         # single Blade root template
├── routes/web.php                  # GET / and POST /contact
├── public/
│   ├── img/, css/, fonts/, vendors/ # static assets
│   └── build/                      # compiled by Vite
├── frankenphp                      # FrankenPHP binary (pre-downloaded)
└── vite.config.js
```
