<?php

use Illuminate\Support\Facades\Route;
use Modules\TutorBooking\Http\Controllers\Admin\BookingController as AdminBookingController;
use Modules\TutorBooking\Http\Controllers\Admin\DashboardController;
use Modules\TutorBooking\Http\Controllers\Admin\FinanceController;
use Modules\TutorBooking\Http\Controllers\Admin\ReportController;
use Modules\TutorBooking\Http\Controllers\Admin\ReviewController as AdminReviewController;
use Modules\TutorBooking\Http\Controllers\Admin\SettingsController;
use Modules\TutorBooking\Http\Controllers\Admin\SubjectController as AdminSubjectController;
use Modules\TutorBooking\Http\Controllers\Admin\SubjectRequestController as AdminSubjectRequestController;
use Modules\TutorBooking\Http\Controllers\Admin\TutorController as AdminTutorController;
use Modules\TutorBooking\Http\Controllers\Front\BookingController;
use Modules\TutorBooking\Http\Controllers\Admin\GroupSessionController as AdminGroupSessionController;
use Modules\TutorBooking\Http\Controllers\Front\FavouriteController;
use Modules\TutorBooking\Http\Controllers\Front\GroupSessionController;
use Modules\TutorBooking\Http\Controllers\Front\RecordingController;
use Modules\TutorBooking\Http\Controllers\Front\ReviewController;
use Modules\TutorBooking\Http\Controllers\Front\SlotController;
use Modules\TutorBooking\Http\Controllers\Front\SubjectController;
use Modules\TutorBooking\Http\Controllers\Front\SubjectRequestController;
use Modules\TutorBooking\Http\Controllers\Front\TutorDirectoryController;
use Modules\TutorBooking\Http\Controllers\Front\TutorProfileController;
use Modules\TutorBooking\Http\Controllers\Tutor\BookingController as TutorBookingController;
use Modules\TutorBooking\Http\Controllers\Tutor\EarningsController;
use Modules\TutorBooking\Http\Controllers\Tutor\GroupSessionController as TutorGroupSessionController;
use Modules\TutorBooking\Http\Controllers\Tutor\ProfileController;

/*
|--------------------------------------------------------------------------
| Public routes
|--------------------------------------------------------------------------
|
| Two segments or more, so the application's root `/{slug}` catch-all can
| never shadow them.
*/
Route::prefix('tutoring')->name('tutoring.')->group(function () {
    Route::get('tutors', [TutorDirectoryController::class, 'index'])->name('tutors.index');
    Route::get('tutors/{slug}', [TutorProfileController::class, 'show'])->name('tutors.show');
    Route::get('tutors/{slug}/slots', [SlotController::class, 'index'])->middleware('throttle:60,1')->name('tutors.slots');

    Route::get('group-sessions', [GroupSessionController::class, 'index'])->name('group-sessions.index');
    Route::get('group-sessions/{session}', [GroupSessionController::class, 'show'])->name('group-sessions.show');

    Route::get('subjects', [SubjectController::class, 'index'])->name('subjects.index');
    Route::get('subjects/{slug}', [SubjectController::class, 'show'])->name('subjects.show');

    Route::post('subject-requests', [SubjectRequestController::class, 'store'])->middleware('throttle:5,1')->name('subject-requests.store');

    Route::middleware('auth')->group(function () {
        Route::get('favourites', [FavouriteController::class, 'index'])->name('favourites.index');
        Route::post('tutors/{slug}/favourite', [FavouriteController::class, 'toggle'])->middleware('throttle:60,1')->name('favourites.toggle');

        Route::get('profile', [ProfileController::class, 'edit'])->name('profile.edit');
        Route::post('profile/submit', [ProfileController::class, 'submit'])->middleware('throttle:10,1')->name('profile.submit');
        Route::put('profile/{section}', [ProfileController::class, 'update'])
            ->whereIn('section', ['basics', 'teaching', 'subjects', 'experience', 'availability'])
            ->name('profile.update');
    });
});

/*
|--------------------------------------------------------------------------
| Booking routes (signed-in, verified users)
|--------------------------------------------------------------------------
|
| `{booking}` and `{rescheduleRequest}` resolve by uuid / id, and every
| action checks that the user belongs to the booking.
*/
Route::middleware(['auth', 'verified'])->prefix('tutoring')->name('tutoring.')->group(function () {
    Route::post('group-sessions/{session}/book', [GroupSessionController::class, 'book'])->middleware('throttle:20,1')->name('group-sessions.book');

    Route::get('tutors/{slug}/book', [BookingController::class, 'create'])->name('bookings.create');
    Route::post('tutors/{slug}/book', [BookingController::class, 'store'])->middleware('throttle:20,1')->name('bookings.store');

    Route::get('checkout/{booking}', [BookingController::class, 'checkout'])->name('checkout.show');
    Route::post('checkout/{booking}/credit', [BookingController::class, 'payWithCredit'])->name('checkout.credit');
    Route::post('checkout/{booking}/free', [BookingController::class, 'confirmFree'])->name('checkout.free');

    Route::get('bookings', [BookingController::class, 'index'])->name('bookings.index');
    Route::get('bookings/{booking}', [BookingController::class, 'show'])->name('bookings.show');
    Route::post('bookings/{booking}/cancel', [BookingController::class, 'cancel'])->name('bookings.cancel');
    Route::get('bookings/{booking}/calendar.ics', [BookingController::class, 'calendar'])->name('bookings.calendar');

    Route::get('bookings/{booking}/join', [BookingController::class, 'join'])->name('bookings.join');
    Route::post('bookings/{booking}/review', [ReviewController::class, 'store'])->middleware('throttle:10,1')->name('reviews.store');
    Route::post('bookings/{booking}/recording-consent', [RecordingController::class, 'consent'])->name('recordings.consent');
    Route::post('bookings/{booking}/recordings', [RecordingController::class, 'store'])->name('recordings.store');
    Route::delete('recordings/{recording}', [RecordingController::class, 'destroy'])->name('recordings.destroy');
    Route::post('reviews/{review}/reply', [ReviewController::class, 'reply'])->name('reviews.reply');

    Route::post('bookings/{booking}/accept', [TutorBookingController::class, 'accept'])->name('bookings.accept');
    Route::post('bookings/{booking}/decline', [TutorBookingController::class, 'decline'])->name('bookings.decline');
    Route::post('bookings/{booking}/reschedule', [TutorBookingController::class, 'reschedule'])->name('bookings.reschedule');
    Route::post('reschedules/{rescheduleRequest}/respond', [TutorBookingController::class, 'respondToReschedule'])->name('reschedules.respond');
});

Route::middleware(['auth', 'role:admin,instructor'])
    ->get('dashboard/tutoring/tutor/bookings', [TutorBookingController::class, 'index'])
    ->name('tutoring.tutor.bookings.index');

Route::middleware(['auth', 'role:admin,instructor'])
    ->get('dashboard/tutoring/tutor/earnings', [EarningsController::class, 'index'])
    ->name('tutoring.tutor.earnings.index');

Route::middleware(['auth', 'role:admin,instructor'])
    ->prefix('dashboard/tutoring/tutor/group-sessions')
    ->name('tutoring.tutor.group-sessions.')
    ->controller(TutorGroupSessionController::class)
    ->group(function () {
        Route::get('/', 'index')->name('index');
        Route::post('/', 'store')->name('store');
        Route::put('{session}', 'update')->name('update');
        Route::post('{session}/cancel', 'cancel')->name('cancel');
    });

/*
|--------------------------------------------------------------------------
| Admin routes
|--------------------------------------------------------------------------
*/
Route::middleware(['auth', 'role:admin'])
    ->prefix('dashboard/tutoring/admin')
    ->name('tutoring.admin.')
    ->group(function () {
        Route::controller(SettingsController::class)->prefix('settings')->name('settings.')->group(function () {
            Route::get('/', 'edit')->name('edit');
            Route::put('/', 'update')->name('update');
            Route::post('tick', 'runTick')->name('tick');
        });

        Route::controller(AdminSubjectController::class)->prefix('subjects')->name('subjects.')->group(function () {
            Route::get('/', 'index')->name('index');
            Route::post('/', 'storeSubject')->name('store');
            Route::put('{subject}', 'updateSubject')->name('update');
            Route::delete('{subject}', 'destroySubject')->name('destroy');

            Route::post('categories', 'storeCategory')->name('categories.store');
            Route::put('categories/{category}', 'updateCategory')->name('categories.update');
            Route::delete('categories/{category}', 'destroyCategory')->name('categories.destroy');
        });

        Route::controller(AdminSubjectRequestController::class)->prefix('subject-requests')->name('subject-requests.')->group(function () {
            Route::get('/', 'index')->name('index');
            Route::put('{subjectRequest}', 'update')->name('update');
        });

        Route::get('/', [DashboardController::class, 'index'])->name('dashboard');

        Route::get('bookings', [AdminBookingController::class, 'index'])->name('bookings.index');
        Route::post('bookings/{booking}/cancel', [AdminBookingController::class, 'cancel'])->name('bookings.cancel');
        Route::post('bookings/{booking}/refunded', [AdminGroupSessionController::class, 'markRefunded'])->name('bookings.refunded');

        Route::controller(AdminGroupSessionController::class)->prefix('group-sessions')->name('group-sessions.')->group(function () {
            Route::get('/', 'index')->name('index');
            Route::post('/', 'store')->name('store');
            Route::post('{session}/cancel', 'cancel')->name('cancel');
        });

        Route::get('reports/bookings.csv', [ReportController::class, 'bookings'])->name('reports.bookings');
        Route::get('reports/ledger.csv', [ReportController::class, 'ledger'])->name('reports.ledger');

        Route::controller(FinanceController::class)->prefix('finance')->name('finance.')->group(function () {
            Route::get('/', 'index')->name('index');
            Route::post('{booking}/clawback', 'clawback')->name('clawback');
        });

        Route::controller(AdminReviewController::class)->prefix('reviews')->name('reviews.')->group(function () {
            Route::get('/', 'index')->name('index');
            Route::put('{review}/visibility', 'visibility')->name('visibility');
        });

        Route::controller(AdminTutorController::class)->prefix('tutors')->name('tutors.')->group(function () {
            Route::get('/', 'index')->name('index');
            Route::post('{profile}/approve', 'approve')->name('approve');
            Route::post('{profile}/reject', 'reject')->name('reject');
            Route::post('{profile}/suspend', 'suspend')->name('suspend');
            Route::post('{profile}/reinstate', 'reinstate')->name('reinstate');
            Route::put('{profile}/feature', 'feature')->name('feature');
            Route::put('{profile}/verify', 'verify')->name('verify');
        });
    });
