# .htaccess → Cloudflare 移行メモ

Cloudflare（Pages / Workers Static Assets）は `.htaccess` を読まない。
役割ごとに以下へ置き換える。

| .htaccess の記述 | Cloudflare での代替 |
|---|---|
| HTTP → HTTPS 強制 | SSL/TLS → Edge Certificates → **Always Use HTTPS** を ON（全サイト共通） |
| www ⇔ apex 統一 | Rules → **Redirect Rules**（下表） |
| `xmlrpc.php` 拒否 | 不要（静的サイトに PHP/WordPress なし。存在しないので 404） |
| 拡張子なし URL（`.html` 隠し） | 不要（Pages は標準で `/about.html` → `/about` に 301、`/about` で配信） |
| Basic 認証（コメントアウト済） | 使うなら Cloudflare Access |
| SSI / `.shtml` | 非対応 → ビルド時に展開（merci-gakudo は要対応） |
| `index.php` | 非対応 → `index.html` へリネーム（forwan.jp は要対応） |

## Redirect Rules（Single Redirect / 301 / パス・クエリ保持）

Dynamic 式: `concat("https://<宛先>", http.request.uri.path)`、「Preserve query string」を ON。

| サイト | 条件（When） | 宛先 |
|---|---|---|
| antiquetyyx-purchase.com | Hostname equals `antiquetyyx-purchase.com` | `https://www.antiquetyyx-purchase.com` |
| fingdesign.com | Hostname equals `fingdesign.com` | `https://www.fingdesign.com` |
| yamami-farm.jp | Hostname equals `yamami-farm.jp` | `https://www.yamami-farm.jp` |
| merci-gakudo.jp | Hostname equals `www.merci-gakudo.jp` | `https://merci-gakudo.jp` |
| nico-ouchi-studio.jp | Hostname equals `www.nico-ouchi-studio.jp` | `https://nico-ouchi-studio.jp` |
| purukogi-yonago.jp | Hostname equals `www.purukogi-yonago.jp` | `https://purukogi-yonago.jp` |
| tochika-healthcare-diet.jp | Hostname equals `www.tochika-healthcare-diet.jp` | `https://tochika-healthcare-diet.jp` |
| yakitoritake.jp | Hostname equals `www.yakitoritake.jp` | `https://yakitoritake.jp` |

メモ:
- nico の旧 .htaccess は `nico-ouchi-studio.jp.jp`（typo）で、実質無効だった。上表は意図どおり `www.nico-ouchi-studio.jp` に修正済み。
- akaiiwa.com の WordPress 用 `index.php` フォールバックは、実体が静的 `index.html` のみのため不要。
