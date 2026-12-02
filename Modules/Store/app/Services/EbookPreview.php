<?php

namespace Modules\Store\Services;

use RuntimeException;
use setasign\Fpdi\Fpdi;

class EbookPreview
{
    public function sample(string $absolutePath, int $pages = 4): string
    {
        if (! is_file($absolutePath)) {
            throw new RuntimeException('The book file is missing.');
        }

        $pdf = new Fpdi;
        $count = $pdf->setSourceFile($absolutePath);
        $limit = min($pages, $count);

        for ($page = 1; $page <= $limit; $page++) {
            $template = $pdf->importPage($page);
            $size = $pdf->getTemplateSize($template);
            $pdf->AddPage($size['orientation'], [$size['width'], $size['height']]);
            $pdf->useTemplate($template);
        }

        return $pdf->Output('S');
    }
}
