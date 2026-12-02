<?php

namespace Modules\Certification\Models;

use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Modules\Certification\Support\CertificateTemplateData;
use Spatie\MediaLibrary\HasMedia;
use Spatie\MediaLibrary\InteractsWithMedia;

class CertificateTemplate extends Model implements HasMedia
{
    use HasFactory, InteractsWithMedia;

    /**
     * The attributes that are mass assignable.
     */
    protected $fillable = [
        'type',
        'name',
        'logo_path',
        'template_data',
        'is_active',
    ];

    /**
     * The attributes that should be cast.
     */
    protected $casts = [
        'is_active' => 'boolean',
    ];

    /**
     * Decoded and normalized on read, so callers always receive a complete
     * version 2 payload regardless of when the row was written.
     *
     * @return Attribute<array<string, mixed>, string>
     */
    protected function templateData(): Attribute
    {
        return Attribute::make(
            get: fn (?string $value): array => CertificateTemplateData::normalize(
                json_decode($value ?? '', true) ?: []
            ),
            set: fn (array|string $value): string => is_string($value)
                ? $value
                : json_encode($value),
        );
    }
}
