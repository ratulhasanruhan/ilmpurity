<?php

namespace Modules\TutorBooking\Models;

use App\Models\User;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Favourite extends Model
{
    protected $table = 'tutoring_favourites';

    protected $fillable = ['user_id', 'profile_id'];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function profile(): BelongsTo
    {
        return $this->belongsTo(TutorProfile::class, 'profile_id');
    }
}
