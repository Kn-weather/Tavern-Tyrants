Critical Elements: Tavern & Tyrants — installable app (v26.12.14.1)
=====================================================================

index.html alone is installable from Chrome once it is served over https, for example on GitHub
Pages: through the game's own "Install App" button (Settings), the install icon in the address
bar, or the browser menu entry "Install page as app" (the name varies by Chrome version). Chrome
needs a secure address: a page opened from a local file cannot be installed.

Files in this folder, to upload next to index.html:

  sw.js                 offline start. The page registers it by itself when it finds it on the
                        server. Without it the app installs and runs, but needs internet.

  apple-touch-icon.png  home-screen icon for iPhone and iPad ("Add to Home Screen" in Safari).
  cover.png             game cover art and website social-sharing thumbnail.

  icons/                the four app icons as files (192 px, 512 px, maskable 512 px and
                        monochrome 512 px). The page carries its own copies; these are spares for
                        a store listing or another host.

After a new version of the game: upload index.html and sw.js together (sw.js names the version
it belongs to). Players who are online always get the newest page.
