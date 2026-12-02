<?php

namespace Modules\TutorBooking\Models;

use Illuminate\Database\Eloquent\Model;
use LogicException;

/**
 * One line of the money log. Lines are only ever added: a correction is a new
 * line that reverses the old one.
 */
class LedgerEntry extends Model
{
    public const UPDATED_AT = null;

    public const GATEWAY = 'gateway';

    public const ESCROW = 'platform_escrow';

    public const TAX = 'tax_payable';

    public const TUTOR = 'tutor_available';

    public const COMMISSION = 'platform_commission';

    public const CREDIT = 'student_credit';

    protected $table = 'tutoring_ledger_entries';

    protected $fillable = ['account', 'type', 'amount_minor', 'currency', 'booking_id', 'user_id', 'meta'];

    protected $casts = ['amount_minor' => 'integer', 'meta' => 'array'];

    protected static function booted(): void
    {
        static::updating(fn () => throw new LogicException('Ledger entries cannot be changed.'));
        static::deleting(fn () => throw new LogicException('Ledger entries cannot be deleted.'));
    }
}
