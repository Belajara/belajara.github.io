// EDIT DATA DI SINI
const wedding = {
  bride: "Nama Wanita",
  groom: "Nama Pria",
  date: "2027-06-20T09:00:00+07:00", // format: YYYY-MM-DDTHH:mm:ss+07:00
  dateText: "Sabtu, 20 Juni 2027",
  ceremonyTime: "09.00 WIB – selesai",
  receptionTime: "11.00 – 14.00 WIB",
  venue: "Nama Gedung / Tempat Acara",
  address: "Alamat lengkap lokasi acara, Kota",
  mapsUrl: "https://maps.google.com/?q=lokasi+acara"
};

document.querySelectorAll("[data-bride]").forEach(el => el.textContent = wedding.bride);
document.querySelectorAll("[data-groom]").forEach(el => el.textContent = wedding.groom);
document.querySelectorAll("[data-date-text]").forEach(el => el.textContent = wedding.dateText);
document.querySelector("[data-ceremony-time]").textContent = wedding.ceremonyTime;
document.querySelector("[data-reception-time]").textContent = wedding.receptionTime;
document.querySelector("[data-venue]").textContent = wedding.venue;
document.querySelector("[data-address]").textContent = wedding.address;
document.getElementById("mapLink").href = wedding.mapsUrl;

// Nama tamu dapat diisi melalui URL: ?to=Nama%20Tamu
const guest = new URLSearchParams(location.search).get("to");
if (guest) document.getElementById("guestName").textContent = guest;

// Countdown
const target = new Date(wedding.date).getTime();
function updateCountdown() {
  let diff = Math.max(0, target - Date.now());
  const d = Math.floor(diff / 86400000); diff %= 86400000;
  const h = Math.floor(diff / 3600000); diff %= 3600000;
  const m = Math.floor(diff / 60000); const s = Math.floor((diff % 60000) / 1000);
  document.getElementById("days").textContent = String(d).padStart(3,"0");
  document.getElementById("hours").textContent = String(h).padStart(2,"0");
  document.getElementById("minutes").textContent = String(m).padStart(2,"0");
  document.getElementById("seconds").textContent = String(s).padStart(2,"0");
}
updateCountdown(); setInterval(updateCountdown,1000);

// Musik piano sederhana dibuat langsung oleh browser (tanpa file musik eksternal).
let audioCtx, musicTimer, noteIndex = 0, musicOn = false;
const melody = [523.25,659.25,783.99,659.25,587.33,698.46,880,698.46,523.25,659.25,783.99,1046.5,880,783.99,659.25,587.33];
function playNote(freq, start) {
  const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = "sine"; osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.0001,start);
  gain.gain.exponentialRampToValueAtTime(0.075,start+0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001,start+1.05);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(start); osc.stop(start+1.08);
}
function startMusic() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  audioCtx.resume(); musicOn = true;
  const tick = () => {
    if (!musicOn) return;
    const now = audioCtx.currentTime;
    playNote(melody[noteIndex % melody.length], now);
    if (noteIndex % 4 === 0) playNote(melody[(noteIndex+2)%melody.length]/2, now);
    noteIndex++;
  };
  tick(); musicTimer = setInterval(tick, 650);
  document.getElementById("musicToggle").innerHTML = '♫ <span>Musik: ON</span>';
}
function stopMusic() {
  musicOn = false; clearInterval(musicTimer);
  if (audioCtx) audioCtx.suspend();
  document.getElementById("musicToggle").innerHTML = '♫ <span>Musik: OFF</span>';
}
document.getElementById("openInvite").addEventListener("click", () => {
  document.getElementById("cover").classList.add("hidden");
  document.getElementById("invitation").classList.remove("hidden");
  document.getElementById("musicToggle").classList.remove("hidden");
  startMusic();
  window.scrollTo(0,0);
});
document.getElementById("musicToggle").addEventListener("click", () => musicOn ? stopMusic() : startMusic());
