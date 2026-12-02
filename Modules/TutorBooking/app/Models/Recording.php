<?php

namespace Modules\TutorBooking\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Recording extends Model
{
    protected $table = 'tutoring_recordings';

    protected $fillable = ['booking_id', 'added_by', 'source', 'url'];

    public function booking(): BelongsTo
    {
        return $this->belongsTo(Booking::class);
    }
}
