// @licstart  The following is the entire license notice for the
//  JavaScript code in this page.
//
//  Copyright (C) 2011, 2014 Ivaylo Valkov <ivaylo@e-valkov.org>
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
// @source http://linternamagica.org/js/download-page.js

window.addEvent("domready", function(e)
{
    // Piwik tracking
    // Destroy the static tracker
    try {
	$('piwik-image-tracker').destroy();
    } catch (err) {}

    var pkBaseURL = (("https:" == document.location.protocol) ?
		     "https://piwik.e-valkov.org/piwik/" :
		     "http://piwik.e-valkov.org/piwik/");
    var piwik_site_id = 3;

    var script = document.createElement("script");
    script.setAttribute('src', pkBaseURL+"piwik.js");
    script.setAttribute('defer', 'defer');
    script.setAttribute('async', 'async');

    $(script).inject($$('head')[0], "bottom");

    window.piwikTracker = null;
    window.piwik_timer = 0;
    var piwik_ticker = function() {
	try {
	    window.piwik_timer++;
	    window.piwikTracker = Piwik.getTracker(pkBaseURL + "piwik.php", piwik_site_id);
	    var piwikTracker = window.piwikTracker;
	    var extensions = "user.js.html|user.js|user.js.gz|"+
		"user.js.bz2|user.js.xz|sig|gz|xz|bz2|tar.gz|"+
		"tar.xz|tar.bz2";
	    piwikTracker.addDownloadExtensions(extensions);
	    piwikTracker.trackPageView();
	    piwikTracker.enableLinkTracking();
	    clearInterval(window.piwik_ticker_id);
	} catch(err) {}

	if (window.piwik_timer > 10) {
	    clearInterval(window.piwik_ticker_id);
	}
    }

    window.piwik_ticker_id = piwik_ticker.periodical(1000);

    // End of Piwik tracking

    if (/epiphany/i.test(navigator.userAgent) &&
	/user\.js$/i.test(window.location.href))
    {
	return;
    }

    var autostart = document.getElementById("autostart");
    if (autostart)
    {
	autostart.style.setProperty("display", "block");
    }

    window.lm = new Object();

    lm.tick = 30;

    var ticker= function()
    {
	lm.tick--;

	var seconds = document.getElementById("ticker");
	if (seconds)
	{
	    seconds.textContent = lm.tick;
	}

	if (lm.tick <= 0)
	{
	    clearInterval(lm.ticker_id);
	}
    };

    lm.ticker_id = setInterval(ticker, 1000);

    var timeout = function () 
    {
	var link = document.getElementById("web-install-download");

	if (link)
	{
	    // It is not a good idea to do user-agent sniffing, but this
	    // is the only way to guess if Greasemonkey is installed.
	    // Redirect to the userscript, if Greasemonkey is likely to be
	    // installed. It starts the installation process
	    // automaticaly. Other implementations (epiphany/Midori) show
	    // the source.

	    window.location.href = link;
	}
    };

    // 30 seconds delay
    setTimeout(timeout, lm.tick*1000);

}, true);
