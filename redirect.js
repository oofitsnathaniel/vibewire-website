const destination = "https://digital-limitations.github.io/vibewire-website/";
const publicSections = new Set(["#top", "#main", "#features", "#screenshots", "#editions", "#downloads", "#privacy", "#faq"]);
const section = window.location.hash === "#home" ? "#top" : window.location.hash;
window.location.replace(destination + (publicSections.has(section) ? section : ""));
