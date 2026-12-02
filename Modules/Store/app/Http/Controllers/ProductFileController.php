<?php

namespace Modules\Store\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Auth;
use Modules\Store\Models\Product;
use Modules\Store\Models\ProductOrder;
use Modules\Store\Services\EbookPreview;
use Spatie\MediaLibrary\MediaCollections\Models\Media;
use Symfony\Component\HttpFoundation\Response;

class ProductFileController extends Controller
{
    public function __construct(private EbookPreview $preview) {}

    public function read(Product $product)
    {
        $file = $this->pdf($product);
        abort_if(! $file, 404);

        return view('store::read', [
            'product' => $product,
            'owned' => $this->owns($product),
            'embed' => request()->boolean('embed'),
            'detailsUrl' => route('products.details', ['slug' => $product->slug, 'id' => $product->id]),
            'streamUrl' => route('products.stream', $product),
        ]);
    }

    public function stream(Product $product): Response
    {
        $file = $this->pdf($product);
        abort_if(! $file, 404);

        $path = $file->getPath();
        abort_unless(is_file($path), 404);

        $headers = $this->headers();

        if ($this->owns($product)) {
            return response()->file($path, $headers);
        }

        try {
            $sample = $this->preview->sample($path, 4);
        } catch (\Throwable $exception) {
            report($exception);
            abort(422, 'The sample pages could not be prepared.');
        }

        return response($sample, 200, $headers);
    }

    /**
     * Older purchase links. Owners get the in-site reader, not a file download.
     */
    public function download(Product $product, string $media)
    {
        return redirect()->route('products.read', $product);
    }

    private function pdf(Product $product): ?Media
    {
        return $product->getMedia(Product::FILES_COLLECTION)
            ->first(fn (Media $media) => str_ends_with(strtolower($media->mime_type ?: $media->file_name), 'pdf')
                || str_ends_with(strtolower($media->file_name), '.pdf'));
    }

    private function owns(Product $product): bool
    {
        $user = Auth::user();
        if (! $user) {
            return false;
        }

        if ($user->role === 'admin') {
            return true;
        }

        if ($user->role === 'instructor' && $user->instructor_id == $product->instructor_id) {
            return true;
        }

        return ProductOrder::where('user_id', $user->id)
            ->where('product_id', $product->id)
            ->where('payment_status', 'paid')
            ->exists();
    }

    /**
     * @return array<string, string>
     */
    private function headers(): array
    {
        return [
            'Content-Type' => 'application/pdf',
            'Content-Disposition' => 'inline',
            'Cache-Control' => 'private, no-store',
            'X-Content-Type-Options' => 'nosniff',
            'X-Frame-Options' => 'SAMEORIGIN',
        ];
    }
}
