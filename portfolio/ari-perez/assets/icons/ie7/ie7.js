/* To avoid CSS expressions while still supporting IE 7 and IE 6, use this script */
/* The script tag referencing this file must be placed before the ending body tag. */

/* Use conditional comments in order to target IE 7 and older:
	<!--[if lt IE 8]><!-->
	<script src="ie7/ie7.js"></script>
	<!--<![endif]-->
*/

(function() {
	function addIcon(el, entity) {
		var html = el.innerHTML;
		el.innerHTML = '<span style="font-family: \'Ariperez-icons\'">' + entity + '</span>' + html;
	}
	var icons = {
		'ari-checkmark-outline': '&#xe903;',
		'ari-email': '&#xe904;',
		'ari-location': '&#xe905;',
		'ari-menu': '&#xe902;',
		'ari-phone': '&#xe906;',
		'ari-user': '&#xe907;',
		'ari-heart': '&#xe90a;',
		'ari-like': '&#xe908;',
		'ari-facebook': '&#xe909;',
		'ari-whatsapp': '&#xe900;',
		'ari-instagram': '&#xe901;',
		'0': 0
		},
		els = document.getElementsByTagName('*'),
		i, c, el;
	for (i = 0; ; i += 1) {
		el = els[i];
		if(!el) {
			break;
		}
		c = el.className;
		c = c.match(/ari-[^\s'"]+/);
		if (c && icons[c[0]]) {
			addIcon(el, icons[c[0]]);
		}
	}
}());
