<?php

namespace Modules\Certification\Models;

use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Modules\Certification\Support\MarksheetTemplateData;
use Spatie\MediaLibrary\HasMedia;
use Spatie\MediaLibrary\InteractsWithMedia;

/**
 * @property int $id
 * @property string $type
 * @property string $name
 * @property string|null $logo_path
 * @property array $template_data
 * @property bool $is_active
 */
class MarksheetTemplate extends Model implements HasMedia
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
     * Activation is handled explicitly by
     * `CertificationService::activateMarksheetTemplate()`, scoped to the
     * template's `type` — a model-level `saving` hook here would deactivate
     * every other template regardless of type, which is what the original
     * implementation did.
     *
     * @return Attribute<array<string, mixed>, string>
     */
    protected function templateData(): Attribute
    {
        return Attribute::make(
            get: fn (?string $value): array => MarksheetTemplateData::normalize(
                json_decode($value ?? '', true) ?: []
            ),
            set: fn (array|string $value): string => is_string($value)
                ? $value
                : json_encode($value),
        );
    }
}
