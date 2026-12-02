<!doctype html>
<html lang="bn">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>{{ $product->title }}</title>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+Bengali:wght@400;600;700&display=swap">
    <style>
        body { margin: 0; font-family: "Noto Sans Bengali", sans-serif; background: #111; color: #fff; }
        header { display: flex; justify-content: space-between; gap: 16px; align-items: center; padding: 12px 16px; background: #1c1c1c; }
        a { color: #fff; }
        main { display: flex; flex-direction: column; align-items: center; gap: 16px; padding: 16px; }
        canvas { max-width: 100%; height: auto; background: #fff; box-shadow: 0 8px 24px rgba(0,0,0,.35); }
        .note { background: #3b2f12; color: #ffe7a3; padding: 8px 12px; border-radius: 8px; }
    </style>
</head>
<body>
@unless ($embed)
<header>
    <strong>{{ $product->title }}</strong>
    <div>
        @if ($owned)
            <span>Full book</span>
        @else
            <span>Sample</span>
            @if ($detailsUrl)
                <a href="{{ $detailsUrl }}">Buy to read the rest</a>
            @endif
        @endif
    </div>
</header>
@endunless
<main>
    @unless ($owned)
        <p class="note">You can read the first 4 pages. The rest of the book opens after purchase.</p>
    @endunless
    <div id="pages"></div>
    <p id="status">Loading the book…</p>
</main>
<script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script>
<script>
    const status = document.getElementById('status');
    const pages = document.getElementById('pages');
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
    pdfjsLib.getDocument({ url: @json($streamUrl), withCredentials: true }).promise.then(async (pdf) => {
        status.textContent = '';
        for (let number = 1; number <= pdf.numPages; number++) {
            const page = await pdf.getPage(number);
            const viewport = page.getViewport({ scale: 1.3 });
            const canvas = document.createElement('canvas');
            canvas.width = viewport.width;
            canvas.height = viewport.height;
            pages.appendChild(canvas);
            await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
        }
    }).catch(() => {
        status.textContent = 'This PDF could not be opened in the reader.';
    });
</script>
</body>
</html>
