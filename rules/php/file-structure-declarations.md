## File Structure & Declarations

### File Opening & Encoding
- **PHP Opening Tag** — Files MUST use the `<?php` opening tag (not short tags like `<?`)
- **File Encoding** — File encoding MUST be UTF-8 without BOM (Byte Order Mark)
- **Strict Types Declaration** — `declare(strict_types=1);` MUST be the first statement after `<?php` tag (except for mixed HTML/PHP files where it can be on the first line)
- **Declare Statement Format** — Declare statement MUST contain no spaces and MUST be exactly `declare(strict_types=1)`

### File Organization
- **Namespace Placement** — Namespace declarations MUST come after the `declare(strict_types=1)` statement
- **Use Statement Order** — Use statements MUST come after namespace, grouped logically, and sorted alphabetically
- **No Closing Tag** — No PHP closing tag `?>` at end of file (except for mixed HTML/PHP files)
- **No Blank Lines** — No blank lines after opening `<?php` tag or before closing tag
- **Content Separation** — Files SHOULD NOT contain both namespace declarations and inline HTML/PHP mixed content

### Example File Structure
```php
<?php
declare(strict_types=1);

namespace App\Services;

use App\Models\User;
use App\Repositories\UserRepository;
use Psr\Log\LoggerInterface;

class UserService
{
    // Class implementation
}
```