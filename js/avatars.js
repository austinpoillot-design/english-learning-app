window.AVATARS = [
  { id: "renard", label: "Renard", img: "avatars/renard.png", legacy: "🦊" },
  { id: "panda", label: "Panda", img: "avatars/panda.png", legacy: "🐼" },
  { id: "grenouille", label: "Grenouille", img: "avatars/grenouille.png", legacy: "🐸" },
  { id: "koala", label: "Koala", img: "avatars/koala.png", legacy: "🐨" },
  { id: "hibou", label: "Hibou", img: "avatars/hibou.png", legacy: "🦉" },
  { id: "baleine", label: "Baleine", img: "avatars/baleine.png", legacy: "🐳" },
  { id: "licorne", label: "Licorne", img: "avatars/licorne.png", legacy: "🦄" },
  { id: "papillon", label: "Papillon", img: "avatars/papillon.png", legacy: "🦋" },
  { id: "chat", label: "Chat", img: "avatars/chat.png", legacy: "🐱" },
  { id: "ours", label: "Ours", img: "avatars/ours.png", legacy: "🐻" },
  { id: "lapin", label: "Lapin", img: "avatars/lapin.png", legacy: "🐰" },
  { id: "pingouin", label: "Pingouin", img: "avatars/pingouin.png", legacy: "🐧" },
  { id: "lion", label: "Lion", img: "avatars/lion.png", legacy: "🦁" },
  { id: "cochon", label: "Cochon", img: "avatars/cochon.png", legacy: "🐷" },
  { id: "chien", label: "Chien", img: "avatars/chien.png", legacy: "🐶" },
  { id: "poussin", label: "Poussin", img: "avatars/poussin.png", legacy: "🐣" }
];

(function () {
  const KNOWN = new Set(["🙂", "😊", "😀"]);
  window.AVATARS.forEach((a) => {
    KNOWN.add(a.id);
    KNOWN.add(a.legacy);
  });

  window.avatarId = function (value) {
    if (!value) return "";
    const a = window.AVATARS.find((x) => x.id === value || x.legacy === value);
    return a ? a.id : "";
  };

  window.avatarHtml = function (value, cls) {
    const id = window.avatarId(value);
    if (id) {
      const a = window.AVATARS.find((x) => x.id === id);
      return `<img class="${cls || ""}" src="${a.img}" alt="${a.label}" draggable="false" loading="lazy">`;
    }
    return KNOWN.has(value) ? value : "🙂";
  };
})();
