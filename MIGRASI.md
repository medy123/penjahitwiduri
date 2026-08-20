# Rencana Migrasi: Static HTML → Laravel + RBAC

Proyek: **Penjahit Widuri** (widuri_taylor)
Status sekarang: situs 100% statis (HTML + Tailwind CSS + vanilla JS + localStorage, tanpa backend).
Target: aplikasi Laravel dengan autentikasi dan RBAC (Role-Based Access Control).

---

## Fase 0 — Prasyarat (Persiapan Lingkungan)

PHP & Composer belum terpasang di mesin (perlu cek ulang setelah install).

1. Install **Laragon** (satu paket: PHP 8.2+, Composer, MySQL, Apache).
2. Buka Laragon → Start All (Apache + MySQL aktif).
3. Verifikasi di terminal:
   ```powershell
   php -v
   composer --version
   mysql --version
   ```
4. (Opsional) `composer config -g process-timeout 2000` agar install package besar tidak timeout.

---

## Fase 1 — Bootstrap Laravel

1. Buat project baru (folder terpisah; situs statis ini tetap menjadi referensi desain):
   ```powershell
   composer create-project laravel/laravel widuri-app
   ```
2. Konfigurasi koneksi database di `.env`:
   ```env
   APP_NAME="Penjahit Widuri"
   APP_URL=http://localhost:8000
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=widuri
   DB_USERNAME=root
   DB_PASSWORD=
   ```
3. `php artisan migrate`
4. Install scaffolding auth (login/register):
   ```powershell
   composer require laravel/breeze --dev
   php artisan breeze:install blade
   npm install
   npm run build
   ```

---

## Fase 2 — RBAC dengan Spatie/laravel-permission

1. `composer require spatie/laravel-permission`
2. `php artisan vendor:publish --provider="Spatie\Permission\PermissionServiceProvider"`
3. `php artisan migrate`
4. Tambahkan trait ke `app/Models/User.php`:
   ```php
   use Spatie\Permission\Traits\HasRoles;

   class User extends Authenticatable
   {
       use HasRoles;
   }
   ```
5. Seeder role & permission:
   - Roles: `admin`, `artisan`, `customer`
   - Permissions: `manage products`, `manage orders`, `view orders`
   - Mapping:
     - `admin` → semua permission
     - `artisan` → `view orders`, `manage orders`
     - `customer` → tidak ada permission (hanya login & belanja)

6. Seeder akun demo:
   - `admin@widuri.test` / password: `password` (role admin)
   - `artisan@widuri.test` / password: `password` (role artisan)
   - `customer@widuri.test` / password: `password` (role customer)

---

## Fase 3 — Struktur Database

Tabel baru (migrasi) selain tabel bawaan Laravel + Spatie:

### products
| Kolom | Tipe | Sumber |
| --- | --- | --- |
| id | bigint (PK) | auto |
| name | string | `name` dari `data.js` |
| slug | string (unique) | `id` dari `data.js` |
| price | bigint | `price` |
| tag | string | `tag` (New Arrivals / New / Bespoke) |
| category | string | `category` (gown / abaya / bespoke) |
| subtitle | string (nullable) | `subtitle` |
| color | string (nullable) | `color` |
| description | text (nullable) | `description` |
| image_url | text | `image` (URL eksternal, tetap dipakai) |
| timestamps | — | auto |

Data produk disalin dari `assets/js/data.js` (12 produk) ke seeder `DatabaseSeeder` / `ProductSeeder`.

### orders
| Kolom | Tipe | Keterangan |
| --- | --- | --- |
| id | bigint (PK) | auto |
| number | string (unique) | format `WID-{6 digit}` |
| user_id | FK users | nullable (guest) |
| customer_name | string | nama dari form checkout |
| phone | string | (baru) untuk kontak WA |
| address | string | dari form |
| city | string | dari form |
| postal_code | string | dari form |
| shipping_method | string | standard / express |
| payment_method | string | bankTransfer / whatsapp |
| subtotal | bigint | |
| shipping | bigint | |
| total | bigint | subtotal + shipping |
| status | string | pending / confirmed / completed |
| date | timestamp | |

### order_items
| Kolom | Tipe | Keterangan |
| --- | --- | --- |
| id | bigint (PK) | auto |
| order_id | FK orders | |
| product_id | FK products (nullable) | |
| name | string | snapshot nama produk |
| size | string | XS…2XL |
| qty | integer | |
| price | bigint | harga saat checkout |

---

## Fase 4 — Konversi Halaman ke Blade

### 4.1 Layout
- `resources/views/layouts/app.blade.php` — berisi `@include('partials.header')` dan `@include('partials.footer')`.
- Header/footer diambil dari fungsi `renderShell()` di `assets/js/store.js` (desktop + mobile nav, cart badge, menu toggle, form newsletter).

### 4.2 Aset
- Salin `assets/css/tailwind.css` dan `assets/js/data.js`, `assets/js/store.js` ke `public/assets/`.
- Opsi integrasi Tailwind:
  - **Disarankan:** pindahkan `tailwind.config.js` + `assets/css/input.css` ke project Laravel dan build lewat Vite (`vite.config.js` sudah ada dari Breeze) agar perubahan token masih ter-recompile. Pastikan dependency `@tailwindcss/forms` & `@tailwindcss/container-queries` dipindah ke `package.json` Laravel.
  - **Alternatif cepat:** cukup salin `tailwind.css` hasil build sebagai asset statis (tidak perlu recompile).

### 4.3 Pemetaan halaman
| Halaman statis | Route Laravel | View |
| --- | --- | --- |
| index.html | `GET /` | welcome |
| new-arrivals.html | `GET /new-arrivals` | pages/new-arrivals |
| koleksi-gaun.html | `GET /koleksi` | pages/koleksi |
| detail-produk.html | `GET /produk/{slug}` | pages/detail-produk |
| custom-tailoring.html | `GET /custom-tailoring` | pages/custom-tailoring |
| tentang-kami.html | `GET /tentang-kami` | pages/tentang-kami |
| kontak-konsultasi.html | `GET /kontak` | pages/kontak |
| keranjang-belanja.html | `GET /keranjang` | pages/keranjang |
| checkout.html | `GET /checkout` | pages/checkout |
| konfirmasi-pesanan.html | `GET /konfirmasi/{order}` | pages/konfirmasi |
| panduan-ukuran.html | `GET /panduan-ukuran` | pages/panduan-ukuran |

Catatan: URL gambar produk dan Google Fonts tetap eksternal, tidak perlu dipindah.

---

## Fase 5 — Integrasi Auth & RBAC

1. **Redirect pasca-login sesuai role** (override `redirectTo` / `authenticated()` di LoginController):
   - `admin` → `/admin`
   - `artisan` → `/admin/orders`
   - `customer` → `/`
2. **Routes dengan middleware role** (`route/web.php`):
   ```php
   Route::middleware(['auth', 'role:admin'])->group(function () {
       Route::resource('/admin/products', ProductController::class);
   });

   Route::middleware(['auth', 'role:admin,artisan'])->group(function () {
       Route::get('/admin', [DashboardController::class, 'index']);
       Route::get('/admin/orders', [OrderController::class, 'index']);
       Route::patch('/admin/orders/{order}', [OrderController::class, 'updateStatus']);
   });
   ```
3. Register middleware alias `role` di `bootstrap/app.php` (Laravel 11+):
   ```php
   ->withMiddleware(function (Middleware $middleware) {
       $middleware->alias(['role' => CheckRole::class]);
   })
   ```

---

## Fase 6 — Admin Panel

| Halaman | Route | Akses | Fitur |
| --- | --- | --- | --- |
| Dashboard | `/admin` | admin, artisan | statistik pesanan & pendapatan |
| Manajemen Produk | `/admin/products` | admin | CRUD produk (index, create, edit, delete) |
| Manajemen Pesanan | `/admin/orders` | admin, artisan | list pesanan, ubah status (pending → confirmed → completed) |

Gunakan permission cek di Blade untuk menampilkan menu sesuai role:
```blade
@can('manage products')
    <a href="{{ route('admin.products.index') }}">Produk</a>
@endcan
```

---

## Fase 7 — Cart & Order ke Database

1. **Cart**: ganti `localStorage` (di `store.js`) dengan **session cart** Laravel:
   - Simpan item `{product_id, size, qty}` di session.
   - Endpoint AJAX: `POST /cart/add`, `PATCH /cart/{product}/{size}`, `DELETE /cart/{product}/{size}`.
   - Badge keranjang diperbarui lewat response count.
2. **Checkout**: form di-render Blade + `@csrf`. `POST /checkout` menyimpan ke tabel `orders` + `order_items`.
3. **Notifikasi WhatsApp**: pola `wa.me` dipertahankan, tapi pesan dibangun dari data order di **database** (di controller), bukan dari localStorage:
   - Nomor tujuan: `6283172941924` (dari `data.js` → pindah ke config/`.env`).
   - Isi pesan: nomor referensi, item (nama, ukuran, qty, harga), subtotal, ongkir, metode bayar, total, nama, alamat, kota.
4. **Konfirmasi pesanan**: halaman `konfirmasi-pesanan.html` menjadi view yang membaca order dari DB berdasarkan `order.number`.

---

## Fase 8 — Testing & Deploy

### Testing
```powershell
php artisan test
```
Contoh feature test RBAC:
- Admin dapat mengakses `GET /admin/products` → 200.
- Customer tidak dapat mengakses `GET /admin/products` → 403 (redirect/forbidden).
- Artisan dapat mengakses `GET /admin/orders` → 200, tetapi tidak boleh ke `/admin/products` → 403.

### Seed data
```powershell
php artisan migrate:fresh --seed
```

### Menjalankan lokal
```powershell
php artisan serve
```
Buka `http://localhost:8000`.

### Deploy (opsional)
- **Shared hosting**: arahkan docroot ke folder `public/` project Laravel.
- **VPS/Cloud**: setup Nginx + PHP-FPM + MySQL, atau gunakan Laravel Forge.
- Set `APP_ENV=production`, `APP_DEBUG=false`, dan `php artisan config:cache`.

---

## Ringkasan Deliverable
1. Aplikasi Laravel `widuri-app` dengan auth (Breeze) + Spatie permission.
2. 12 produk, role (admin/artisan/customer), dan akun demo di seeder.
3. 11 halaman front-end dikonversi ke Blade.
4. Admin panel: dashboard, CRUD produk (admin), manajemen pesanan (admin & artisan).
5. Cart berbasis session + order di database + notifikasi WhatsApp dari data server.
6. Feature test RBAC.

---

## Catatan
- Biarkan project statis ini (folder `widuri_taylor`) sebagai referensi desain sampai migrasi selesai.
- Perubahan harga/ongkir (`FREE_SHIP_THRESHOLD = 2000000`, `SHIPPING = { standard: 50000, express: 150000 }`) juga dipindah ke `.env` / config Laravel.