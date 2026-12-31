// Remplace ces valeurs par celles de ton projet Supabase :
// Dashboard → Project Settings → API → Project URL et anon public key.
window.SUPABASE_CONFIG = {
  url: "https://icjqqrtcwisaymmqygtl.supabase.co",
  anonKey: "sb_publishable_KcTG37poTLO-n9j9FR9Y_A_Pl7mCFRs"
};

// Maintenance : mets on: true pour fermer l'app, on: false pour l'ouvrir à tous.
// Le compte admin (identifié par son empreinte, jamais par son email) passe toujours ;
// tous les autres comptes (et visiteurs) voient l'écran de maintenance.
function sha256hex(ascii) {
  function rightRotate(v, a) { return (v >>> a) | (v << (32 - a)); }
  var mathPow = Math.pow, maxWord = mathPow(2, 32), result = "", words = [], asciiBitLength = ascii.length * 8;
  var hash = [], k = [], primeCounter = 0;
  var isComposite = {};
  for (var candidate = 2; primeCounter < 64; candidate++) {
    if (!isComposite[candidate]) {
      for (var i = 0; i < 313; i += candidate) isComposite[i] = candidate;
      hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
      k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
    }
  }
  ascii += "\x80";
  while (ascii.length % 64 - 56) ascii += "\x00";
  for (i = 0; i < ascii.length; i++) {
    var j = ascii.charCodeAt(i);
    if (j >> 8) return "";
    words[i >> 2] |= j << ((3 - i) % 4) * 8;
  }
  words[words.length] = (asciiBitLength / maxWord) | 0;
  words[words.length] = asciiBitLength;
  for (j = 0; j < words.length;) {
    var w = words.slice(j, j += 16), oldHash = hash.slice(0, 8);
    for (i = 0; i < 64; i++) {
      var w15 = w[i - 15], w2 = w[i - 2];
      var a = hash[0], e = hash[4];
      var temp1 = hash[7]
        + (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25))
        + ((e & hash[5]) ^ ((~e) & hash[6]))
        + k[i]
        + (w[i] = (i < 16) ? w[i] : (w[i - 16] + (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) + w[i - 7] + (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) | 0);
      var temp2 = (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
      hash = [(temp1 + temp2) | 0].concat(hash);
      hash[4] = (hash[4] + temp1) | 0;
      hash.pop();
    }
    for (i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
  }
  for (i = 0; i < 8; i++) {
    for (j = 3; j + 1; j--) {
      var b = (hash[i] >> (j * 8)) & 255;
      result += ((b < 16) ? 0 : "") + b.toString(16);
    }
  }
  return result;
}

window.MAINTENANCE = {
  on: false,
  adminHash: "f1893e3ef894104a8201ababe6acb4b0b11cb2d3a3f433e6e77791946f38900f",
  matches(email) {
    return sha256hex(String(email || "").trim().toLowerCase()) === this.adminHash;
  }
};

// Blague de Pip : pop-up affiché UNE fois à la connexion du compte ciblé.
// Mets l'email exact du compte (insensible à la casse) et le message.
// Laisse email vide ("" ) pour désactiver.
window.PRANK = {
  email: "lion_tigre.25@icloud.com",
  title: "PIP A UN MESSAGE POUR TOI",
  message: "📬 Rapport confidentiel — dossier lion_tigre.25\n\nAprès 2 300 analyses, mon IA n'a toujours pas tranché : lion ou tigre ? Verdict final — un lion qui ronronne en anglais. 🦁💤\n\nBonne nouvelle : tu roaris de mieux en mieux.\nMauvaise nouvelle : mes capteurs ont détecté du pur miam-miam dans tes \"th\". 😹\n\nSigné : Pip, ta bulle d'anglais préférée 💙\n\nP.S. : C'est ton fils qui m'a demandé de dire ça. Moi, je trouve ta crinière magnifique. 🫧",
  button: "OK OK j'ai compris 😑"
};
