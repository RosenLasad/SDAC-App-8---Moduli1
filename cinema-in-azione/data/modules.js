// Cinema in azione - elenco generale dei moduli
// Questo file contiene solo le informazioni necessarie per mostrare le card dei moduli.
window.CINEMA_ACTION_MODULES = [
  { id: "regia", title: "Regia", icon: "🎬", available: true, status: "Attivo" },
  { id: "operatore-dop", title: "Operatore + D.O.P.", icon: "🎥", available: false, status: "In arrivo" },
  { id: "sceneggiatura", title: "Sceneggiatura", icon: "✍️", available: false, status: "In arrivo" },
  { id: "montaggio", title: "Montaggio", icon: "✂️", available: false, status: "In arrivo" },
  { id: "audio", title: "Audio", icon: "🎧", available: false, status: "In arrivo" }
];

window.CIA_DATA = window.CIA_DATA || { modules: {}, categories: {} };
