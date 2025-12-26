<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\BookingController;
use App\Http\Controllers\MenuController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\PaymentController;
use App\Http\Controllers\PublicMenuController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\LocaleController;
use App\Http\Controllers\RoomController;
use App\Http\Controllers\RoomTypeController;
use App\Http\Controllers\GuestController;
use App\Http\Controllers\CorporatePartnerController;
use App\Http\Controllers\InventoryItemController;
use App\Http\Controllers\InventoryCategoryController;
use App\Http\Controllers\InternalOrderController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome');
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
    
    Route::resource('bookings', BookingController::class);
    Route::post('/bookings/{booking}/check-in', [BookingController::class, 'checkIn'])->name('bookings.check-in');
    Route::post('/bookings/{booking}/check-out', [BookingController::class, 'checkOut'])->name('bookings.check-out');
    Route::get('/bookings/{booking}/receipt', [BookingController::class, 'downloadReceipt'])->name('bookings.receipt');
    
    Route::resource('menu', MenuController::class);
    Route::resource('orders', OrderController::class);
    Route::post('/orders/{order}/status', [OrderController::class, 'updateStatus'])->name('orders.update-status');
    
    Route::resource('internal-orders', InternalOrderController::class);
    Route::post('/internal-orders/{order}/fulfill', [InternalOrderController::class, 'fulfill'])->name('internal-orders.fulfill');

    Route::resource('corporate-partners', CorporatePartnerController::class);
    Route::resource('rooms', RoomController::class);
    Route::resource('room-types', RoomTypeController::class);
    Route::resource('guests', GuestController::class);
    Route::resource('inventory-items', InventoryItemController::class);
    Route::resource('inventory-categories', InventoryCategoryController::class);
    
    Route::post('/payments/process', [PaymentController::class, 'process'])->name('payments.process');
    
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    Route::post('/set-locale', [LocaleController::class, 'setLocale'])->name('set-locale');
});

Route::get('/room-service/{room}/{token}', [PublicMenuController::class, 'show'])
    ->name('public.menu');
Route::get('/restaurant-menu/{token}', [PublicMenuController::class, 'showTableMenu'])
    ->name('public.table_menu');
Route::post('/public/order', [PublicOrderController::class, 'store'])->name('public.order.store');
Route::post('/locale', [LocaleController::class, 'update'])->name('locale.update');

// Public Booking Flow
use App\Http\Controllers\PublicBookingController;
Route::get('/booking/search', [PublicBookingController::class, 'search'])->name('public.booking.search');
Route::get('/booking/rooms/{roomType}', [PublicBookingController::class, 'showDetails'])->name('public.booking.details');
Route::post('/booking/reserve', [PublicBookingController::class, 'store'])->name('public.booking.reserve');
Route::get('/booking/payment/{booking}', [PublicBookingController::class, 'payment'])->name('public.booking.payment');
Route::post('/booking/payment/{booking}/confirm', [PublicBookingController::class, 'confirmPayment'])->name('public.booking.confirm');
Route::get('/booking/success/{booking}', [PublicBookingController::class, 'success'])->name('public.booking.success');

require __DIR__.'/auth.php';
