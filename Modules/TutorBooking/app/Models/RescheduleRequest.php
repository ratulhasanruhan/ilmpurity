<?php

namespace Modules\TutorBooking\Models;

use App\Models\User;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Modules\TutorBooking\Enums\RescheduleStatus;

class RescheduleRequest extends Model
{
    protected $table = 'tutoring_reschedule_requests';

    protected $fillable = ['booking_id', 'proposed_by', 'new_starts_at', 'new_ends_at', 'status', 'reason', 'expires_at', 'responded_at'];

    protected $casts = [
        'status' => RescheduleStatus::class,
        'new_starts_at' => 'datetime',
        'new_ends_at' => 'datetime',
        'expires_at' => 'datetime',
        'responded_at' => 'datetime',
    ];

    public function booking(): BelongsTo
    {
        return $this->belongsTo(Booking::class);
    }

    public function proposer(): BelongsTo
    {
        return $this->belongsTo(User::class, 'proposed_by');
    }

    public function isPending(): bool
    {
        return $this->status === RescheduleStatus::Pending && $this->expires_at->isFuture();
    }
}
