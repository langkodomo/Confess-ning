
// Buat hati berjatuhan
function createHeart() {
  const heart = document.createElement('div');
  heart.classList.add('heart');
  heart.style.left = `${Math.random() * 100}vw`;
  heart.style.animationDuration = `${Math.random() * 3 + 5}s`;
  heart.style.opacity = Math.random();
  document.querySelector('.hearts-bg').appendChild(heart);
  setTimeout(() => heart.remove(), 8000); // hapus setelah 8s
}

// Buat banyak hati secara berkala
setInterval(createHeart, 300); 
$("#open").click(() => {
  $("#envelope").toggleClass('open close')
  setTimeout(() => {
    $("#page1").fadeOut(() => $("#nameForm").fadeIn());
  }, 1800);
});

function wellbeingResponse(response) {
  $("#nameForm").fadeOut(() => {
    let text;
    if (response === 'Baik') {
      text = "Yippieeeee sl u klang klang ning ning 💖";
    } else {
      text = "Aaa... baiklah, pasti capek banget ya hari ini.But its okay semangat ya! Karena JUJU pasti kerennnnnnnnn banget yipyip. Nanti cerita ote???";
    }
    $("#greetingText").text(text);
    $("#messageSection").fadeIn();
  })
}

function askMara() {
  $("#messageSection").fadeOut(() => $("#Mara").fadeIn());
}

function MaraResponse(response) {
  // jawaban Ya/Tidak di sini bisa diberi logika kalau mau
  $("#Mara").fadeOut(() => $("#SorrySection").fadeIn());
}

function sorryResponse(response) {
  $("#SorrySection").fadeOut(() => $("#apologySection").fadeIn());
}

$("#youtubeButton").click(() => {
  window.location.href = "https://www.tiktok.com/@zatangtorkjebjeb/video/7697539628143758600?is_from_webapp=1&sender_device=pc";
});
