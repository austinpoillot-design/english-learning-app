// Remplace ces valeurs par celles de ton projet Supabase :
// Dashboard → Project Settings → API → Project URL et anon public key.
window.SUPABASE_CONFIG = {
  url: "https://icjqqrtcwisaymmqygtl.supabase.co",
  anonKey: "sb_publishable_KcTG37poTLO-n9j9FR9Y_A_Pl7mCFRs"
};

// Maintenance : mets on: false pour rouvrir l'app à tout le monde.
// L'email listé passe toujours ; tous les autres comptes (et visiteurs) voient l'écran de maintenance.
window.MAINTENANCE = {
  on: false,
  email: "austin.poillot@icloud.com"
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
