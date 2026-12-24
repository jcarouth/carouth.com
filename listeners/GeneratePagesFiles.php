<?php

namespace App\Listeners;

use TightenCo\Jigsaw\Jigsaw;

/**
 * Writes the files Cloudflare Pages reads from the build output:
 *
 * - `_redirects`: legacy URL redirects. Written here because Jigsaw skips
 *   source files whose names start with an underscore.
 * - `404.html`: Pages serves the nearest 404.html for missing paths, but
 *   Jigsaw renders source/404.blade.php to /404/index.html.
 */
class GeneratePagesFiles
{
    protected $redirects = [
        '/blog/2014/05/25/signing-pgp-keys/' => '/articles/signing-pgp-keys/',
        '/blog/2015/02/05/my-proposal-was-rejected/' => '/articles/my-proposal-was-rejected/',
        '/blog/2015/02/15/i-am-a-technical-lead/' => '/articles/i-am-a-technical-lead/',
    ];

    public function handle(Jigsaw $jigsaw)
    {
        $dest = $jigsaw->getDestinationPath();

        $lines = collect($this->redirects)
            ->map(fn ($to, $from) => "{$from} {$to} 301")
            ->implode("\n");
        file_put_contents($dest . '/_redirects', $lines . "\n");

        if (file_exists($dest . '/404/index.html')) {
            copy($dest . '/404/index.html', $dest . '/404.html');
        }
    }
}
