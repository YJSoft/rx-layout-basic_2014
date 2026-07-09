{{-- Original design/markup: Copyright (C) NAVER <http://www.navercorp.com> (XE Contest 2014 Template A / Basic) --}}
{{-- Rhymix layout port: Copyright (C) YJSoft --}}
{{-- This program is free software; you can redistribute it and/or modify it under the terms of the GNU General Public License as published by the Free Software Foundation; either version 2 of the License, or (at your option) any later version. --}}
@php
    Context::addBodyClass($layout_info->colorset ?? '');
@endphp
<load target="../css/basic.layout.css" />
<load target="../css/icon.css" />
@if(($layout_info->WEB_FONT ?? 'N') == 'Y')
<load target="../css/basic.layout.webfont.css" />
@endif
<load target="../js/basic.layout.js" type="body" />
