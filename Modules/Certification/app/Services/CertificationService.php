<?php

namespace Modules\Certification\Services;

use App\Services\MediaService;
use Modules\Certification\Models\CertificateTemplate;
use Modules\Certification\Models\MarksheetTemplate;
use Modules\Certification\Support\CertificateTemplateData;
use Modules\Certification\Support\MarksheetTemplateData;

class CertificationService extends MediaService
{
    public function createCertificateTemplate(array $data): CertificateTemplate
    {
        $template = CertificateTemplate::create([
            'name' => $data['name'],
            'type' => $data['type'],
            'template_data' => CertificateTemplateData::normalize($data['template_data']),
        ]);

        if (array_key_exists('logo', $data) && $data['logo']) {
            $template->update([
                'logo_path' => $this->addNewDeletePrev($template, $data['logo'], 'certificates_logo'),
            ]);
        } elseif (! empty($data['logo_media_url'])) {
            $this->deleteCertificateLogo($template);
            $template->update([
                'logo_path' => $data['logo_media_url'],
            ]);
        }

        return $template;
    }

    public function updateCertificateTemplate(string $id, array $data): CertificateTemplate
    {
        $template = CertificateTemplate::findOrFail($id);

        $attributes = [
            'name' => $data['name'],
            'type' => $data['type'],
            'template_data' => CertificateTemplateData::normalize($data['template_data']),
        ];

        if (array_key_exists('logo', $data) && $data['logo']) {
            $attributes['logo_path'] = $this->addNewDeletePrev($template, $data['logo'], 'certificates_logo');
        } elseif (! empty($data['logo_media_url'])) {
            $this->deleteCertificateLogo($template);
            $attributes['logo_path'] = $data['logo_media_url'];
        } elseif (! empty($data['remove_logo'])) {
            $this->deleteCertificateLogo($template);
            $attributes['logo_path'] = null;
        }

        $template->update($attributes);

        return $template->fresh();
    }

    private function deleteCertificateLogo(CertificateTemplate $template): void
    {
        $template->getMedia('*', ['name' => 'certificates_logo'])->each->delete();
    }

    public function activateCertificateTemplate(string $id, string $type): void
    {
        $template = CertificateTemplate::findOrFail($id);

        CertificateTemplate::where('id', '!=', $id)
            ->where('type', $type)
            ->update(['is_active' => false]);

        $template->update(['is_active' => true]);
    }

    public function deleteCertificateTemplate(string $id): void
    {
        CertificateTemplate::findOrFail($id)->delete();
    }

    public function getActiveCertificateTemplate(string $type)
    {
        return CertificateTemplate::where('is_active', true)
            ->where('type', $type)
            ->first()
            ?? $this->defaultCertificateTemplate();
    }

    /**
     * Stand-in used when an admin has not activated a template yet, so
     * students still see a usable certificate.
     *
     * @return array{id: int, type: string, name: string, logo_path: null, template_data: array<string, mixed>, is_active: bool}
     */
    public function defaultCertificateTemplate(string $type = 'course'): array
    {
        return [
            'id' => 0,
            'type' => $type,
            'name' => 'Default Template',
            'logo_path' => null,
            'template_data' => CertificateTemplateData::default(),
            'is_active' => false,
        ];
    }

    public function createMarksheetTemplate(array $data): MarksheetTemplate
    {
        $template = MarksheetTemplate::create([
            'name' => $data['name'],
            'type' => $data['type'],
            'template_data' => MarksheetTemplateData::normalize($data['template_data']),
        ]);

        if (array_key_exists('logo', $data) && $data['logo']) {
            $template->update([
                'logo_path' => $this->addNewDeletePrev($template, $data['logo'], 'marksheets_logo'),
            ]);
        } elseif (! empty($data['logo_media_url'])) {
            $this->deleteMarksheetLogo($template);
            $template->update([
                'logo_path' => $data['logo_media_url'],
            ]);
        }

        return $template;
    }

    public function updateMarksheetTemplate(string $id, array $data): MarksheetTemplate
    {
        $template = MarksheetTemplate::findOrFail($id);

        $attributes = [
            'name' => $data['name'],
            'type' => $data['type'],
            'template_data' => MarksheetTemplateData::normalize($data['template_data']),
        ];

        if (array_key_exists('logo', $data) && $data['logo']) {
            $attributes['logo_path'] = $this->addNewDeletePrev($template, $data['logo'], 'marksheets_logo');
        } elseif (! empty($data['logo_media_url'])) {
            $this->deleteMarksheetLogo($template);
            $attributes['logo_path'] = $data['logo_media_url'];
        } elseif (! empty($data['remove_logo'])) {
            $this->deleteMarksheetLogo($template);
            $attributes['logo_path'] = null;
        }

        $template->update($attributes);

        return $template->fresh();
    }

    private function deleteMarksheetLogo(MarksheetTemplate $template): void
    {
        $template->getMedia('*', ['name' => 'marksheets_logo'])->each->delete();
    }

    public function activateMarksheetTemplate(string $id, string $type): void
    {
        $template = MarksheetTemplate::findOrFail($id);

        MarksheetTemplate::where('id', '!=', $id)
            ->where('type', $type)
            ->update(['is_active' => false]);

        $template->update(['is_active' => true]);
    }

    public function deleteMarksheetTemplate(string $id): void
    {
        // Spatie MediaLibrary's `InteractsWithMedia` trait removes the
        // logo automatically on model deletion.
        MarksheetTemplate::findOrFail($id)->delete();
    }

    public function getActiveMarksheetTemplate(string $type)
    {
        return MarksheetTemplate::where('is_active', true)
            ->where('type', $type)
            ->first()
            ?? $this->defaultMarksheetTemplate($type);
    }

    /**
     * Stand-in used when an admin has not activated a template yet, so
     * students still see a usable marksheet.
     *
     * @return array{id: int, type: string, name: string, logo_path: null, template_data: array<string, mixed>, is_active: bool}
     */
    public function defaultMarksheetTemplate(string $type = 'course'): array
    {
        return [
            'id' => 0,
            'type' => $type,
            'name' => 'Default Marksheet',
            'logo_path' => null,
            'template_data' => MarksheetTemplateData::default(),
            'is_active' => false,
        ];
    }
}
