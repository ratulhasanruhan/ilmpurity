<?php

namespace Modules\TutorBooking\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Modules\TutorBooking\Database\Factories\CredentialFactory;
use Modules\TutorBooking\Enums\CredentialType;

class Credential extends Model
{
    use HasFactory;

    protected $table = 'tutoring_credentials';

    protected $fillable = ['profile_id', 'type', 'title', 'institution', 'year_from', 'year_to', 'description', 'verified_at'];

    protected $casts = [
        'type' => CredentialType::class,
        'verified_at' => 'datetime',
    ];

    protected static function newFactory(): CredentialFactory
    {
        return CredentialFactory::new();
    }

    public function profile(): BelongsTo
    {
        return $this->belongsTo(TutorProfile::class, 'profile_id');
    }
}
