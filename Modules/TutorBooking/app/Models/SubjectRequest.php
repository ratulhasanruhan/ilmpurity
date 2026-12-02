<?php

namespace Modules\TutorBooking\Models;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Modules\TutorBooking\Database\Factories\SubjectRequestFactory;
use Modules\TutorBooking\Enums\SubjectRequestStatus;

class SubjectRequest extends Model
{
    use HasFactory;

    protected $table = 'tutoring_subject_requests';

    protected $fillable = ['user_id', 'name', 'email', 'subject_name', 'details', 'status', 'admin_reply'];

    protected $casts = ['status' => SubjectRequestStatus::class];

    protected static function newFactory(): SubjectRequestFactory
    {
        return SubjectRequestFactory::new();
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
