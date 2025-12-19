function updateClock() {
  const now = new Date();

  let h = now.getHours();
  let m = now.getMinutes();
  let s = now.getSeconds();

  const ampm = h >= 12 ? "PM" : "AM";
  document.getElementById("ampm").innerText = ampm;

  h = h % 12 || 12;

  h = h < 10 ? "0" + h : h;
  m = m < 10 ? "0" + m : m;
  s = s < 10 ? "0" + s : s;

  document.getElementById("time").innerText = `${h}:${m}:${s}`;

  const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  document.getElementById("day").innerText = days[now.getDay()];

  document.getElementById("date").innerText =
    now.getFullYear() + "/" +
    (now.getMonth()+1) + "/" +
    now.getDate();

  if (now.getHours() >= 6 && now.getHours() < 18) {
    document.body.className = "day-theme";
  } else {
    document.body.className = "night-theme";
  }
}

setInterval(updateClock, 1000);
updateClock();
