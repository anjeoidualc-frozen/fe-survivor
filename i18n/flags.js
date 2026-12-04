/* =====================================================================================================
   Fé Survivor — i18n/flags.js
   Bandeiras desenhadas em SVG (sem arquivos de imagem, sem rede), para o seletor de idioma.
   Uma bandeira por país (código ISO 3166-1 alfa-2, em meta.flag do idioma). Estilo simplificado, 3:2,
   renderizado com bordas nítidas para combinar com a pixel art do jogo.
   API: FEFlags.has(code) · FEFlags.url(code) -> data URI SVG (ou "" se não houver).
   ===================================================================================================== */
(function (global) {
  "use strict";
  function star(cx, cy, r, rot) {
    var pts = [];
    for (var i = 0; i < 10; i++) {
      var a = ((i * 36 + (rot || -90)) * Math.PI) / 180,
        rr = i % 2 ? r * 0.382 : r;
      pts.push((cx + rr * Math.cos(a)).toFixed(2) + "," + (cy + rr * Math.sin(a)).toFixed(2));
    }
    return '<polygon points="' + pts.join(" ") + '"/>';
  }
  function bands(dir, colors, weights) {
    var total = (weights || colors.map(function () { return 1; })).reduce(function (a, b) { return a + b; }, 0),
      pos = 0, out = "";
    colors.forEach(function (c, i) {
      var w = ((weights ? weights[i] : 1) / total) * (dir === "v" ? 30 : 20);
      out += dir === "v"
        ? '<rect x="' + pos.toFixed(2) + '" y="0" width="' + w.toFixed(2) + '" height="20" fill="' + c + '"/>'
        : '<rect x="0" y="' + pos.toFixed(2) + '" width="30" height="' + w.toFixed(2) + '" fill="' + c + '"/>';
      pos += w;
    });
    return out;
  }
  var usStripes = "";
  for (var s = 0; s < 13; s++) usStripes += '<rect x="0" y="' + ((s * 20) / 13).toFixed(2) + '" width="30" height="' + (20 / 13 + 0.05).toFixed(2) + '" fill="' + (s % 2 ? "#fff" : "#b22234") + '"/>';
  var usStars = "";
  for (var r = 0; r < 4; r++) for (var c = 0; c < 5; c++) usStars += '<rect x="' + (1.6 + c * 2.2) + '" y="' + (1.3 + r * 2.4) + '" width="1" height="1"/>';

  var FLAGS = {
    BR: '<rect width="30" height="20" fill="#009c3b"/><polygon points="15,2 27.5,10 15,18 2.5,10" fill="#ffdf00"/><circle cx="15" cy="10" r="4.6" fill="#002776"/><rect x="10.8" y="9.2" width="8.4" height="1.4" fill="#fff"/>',
    US: usStripes + '<rect width="13" height="10.77" fill="#3c3b6e"/><g fill="#fff">' + usStars + "</g>",
    ES: bands("h", ["#aa151b", "#f1bf00", "#aa151b"], [1, 2, 1]),
    FR: bands("v", ["#0055a4", "#fff", "#ef4135"]),
    DE: bands("h", ["#000", "#dd0000", "#ffce00"]),
    IT: bands("v", ["#009246", "#fff", "#ce2b37"]),
    /* ES-AR: bandeira dividida em diagonal (canto inferior esquerdo -> superior direito).
       Acima da diagonal: Espanha. Abaixo: Argentina. Usada pelo es-419. */
    "ES-AR":
      '<defs><clipPath id="fe-esar-a"><polygon points="0,0 30,0 0,20"/></clipPath>' +
      '<clipPath id="fe-esar-b"><polygon points="30,0 30,20 0,20"/></clipPath></defs>' +
      '<g clip-path="url(#fe-esar-a)">' + bands("h", ["#aa151b", "#f1bf00", "#aa151b"], [1, 2, 1]) + "</g>" +
      '<g clip-path="url(#fe-esar-b)">' + bands("h", ["#74acdf", "#fff", "#74acdf"]) +
      '<circle cx="20" cy="13" r="2.2" fill="#f6b40e"/></g>',
    NL: bands("h", ["#ae1c28", "#fff", "#21468b"]),
    RO: bands("v", ["#002b7f", "#fcd116", "#ce1126"]),
    UA: bands("h", ["#0057b7", "#ffd700"]),
    RU: bands("h", ["#fff", "#0039a6", "#d52b1e"]),
    JP: '<rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="6" fill="#bc002d"/>',
    CN: '<rect width="30" height="20" fill="#de2910"/><g fill="#ffde00">' + star(5, 5, 3) + star(10, 2, 1) + star(12, 4.5, 1) + star(12, 7.5, 1) + star(10, 10, 1) + "</g>",
  };

  function url(code) {
    var body = FLAGS[String(code || "").toUpperCase()];
    if (!body) return "";
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 20" shape-rendering="crispEdges">' + body + "</svg>";
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }
  global.FEFlags = {
    has: function (code) { return !!FLAGS[String(code || "").toUpperCase()]; },
    url: url,
  };
})(typeof window !== "undefined" ? window : this);
