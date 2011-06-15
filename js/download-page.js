// @licstart  The following is the entire license notice for the
//  JavaScript code in this page.
//
//  Copyright (C) 2011  Ivaylo Valkov <ivaylo@e-valkov.org>
//
//  The JavaScript code in this page is free software: you can
//  redistribute it and/or modify it under the terms of the GNU
//  General Public License (GNU GPL) as published by the Free Software
//  Foundation, either version 3 of the License, or (at your option)
//  any later version.  The code is distributed WITHOUT ANY WARRANTY
//  without even the implied warranty of MERCHANTABILITY or FITNESS
//  FOR A PARTICULAR PURPOSE.  See the GNU GPL for more details.
//
//  As additional permission under GNU GPL version 3 section 7, you
//  may distribute non-source (e.g., minimized or compacted) forms of
//  that code without the copy of the GNU GPL normally required by
//  section 4, provided you include this license notice and a URL
//  through which recipients can access the Corresponding Source.
//
//  @licend  The above is the entire license notice
//  for the JavaScript code in this page.
//
// @source http://e-valkov.org/linterna-magica/js/download-page.js

window.addEventListener("load", function(e)
{
    var timeout = function () 
    {
	var link = document.getElementById("web-install-download");
	if (link &&
	    /Firefox|Gecko\/[0-9]+|IceCat/i.test(navigator.userAgent))
	{
	    // It is not a good idea to do user-agent sniffing, but this
	    // is the only way to guess if Greasemonkey is installed.
	    // Redirect to the userscript, if Greasemonkey is likely to be
	    // installed. It starts the installation process
	    // automaticaly. Other implementations (epiphany/Midori) show
	    // the source.
	    window.location = link;
	};

	// 10 seconds delay
	setTimeout(timeout, 10000);
    }
}, true);
