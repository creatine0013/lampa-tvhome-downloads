(function () {
    'use strict';
    if (window.tvhomeDownloads) return;
    window.tvhomeDownloads = true;

    function hashOf(element) {
        var fields = [element.MagnetUri, element.Link, element.InfoHash, element.magnet, element.link, element.hash];
        for (var i = 0; i < fields.length; i++) {
            var value = String(fields[i] || '');
            if (/^[0-9a-f]{40}$/i.test(value)) return value.toLowerCase();
            var match = /^magnet:\?(?:[^#]*&)?xt=urn:btih:([0-9a-f]{40})(?:&|$)/i.exec(value);
            if (match) return match[1].toLowerCase();
        }
    }

    Lampa.Listener.follow('torrent', function (e) {
        if (e.type !== 'onlong' || !e.menu || !window.AndroidJS || !AndroidJS.openTorrentLink) return;
        var enabled = Lampa.Controller.enabled().name;
        function entry(title, path) {
            e.menu.unshift({title: title, onSelect: function () {
                Lampa.Controller.toggle(enabled);
                AndroidJS.openTorrentLink('tvhome://' + path, '{}');
            }});
        }
        entry('Загрузки', 'downloads');
        var hash = hashOf(e.element || {});
        if (hash) entry('Скачать на телевизор', 'download/' + hash);
        else e.menu.unshift({title: 'Скачать на телевизор · нет magnet-ссылки', onSelect: function () {
            Lampa.Controller.toggle(enabled);
            Lampa.Noty.show('Выберите раздачу с magnet-ссылкой');
        }});
    });
})();
