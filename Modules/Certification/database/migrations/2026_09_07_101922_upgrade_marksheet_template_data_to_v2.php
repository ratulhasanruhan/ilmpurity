<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Modules\Certification\Support\MarksheetTemplateData;

return new class extends Migration
{
    /**
     * Rewrites every stored `template_data` blob into the version 2 shape.
     *
     * `MarksheetTemplate::templateData()` normalizes on read as well, so this
     * is about keeping the stored rows clean rather than about correctness —
     * but it means a row is only ever converted once.
     */
    public function up(): void
    {
        DB::table('marksheet_templates')
            ->select('id', 'template_data')
            ->orderBy('id')
            ->chunk(100, function ($templates): void {
                foreach ($templates as $template) {
                    $decoded = json_decode($template->template_data ?? '', true) ?: [];

                    if (($decoded['version'] ?? null) === MarksheetTemplateData::VERSION) {
                        continue;
                    }

                    DB::table('marksheet_templates')
                        ->where('id', $template->id)
                        ->update([
                            'template_data' => json_encode(
                                MarksheetTemplateData::normalize($decoded)
                            ),
                        ]);
                }
            });
    }

    /**
     * Version 1 carried strictly less information than version 2, so there is
     * nothing to restore — the normalizer would rebuild the same payload.
     */
    public function down(): void
    {
        //
    }
};
