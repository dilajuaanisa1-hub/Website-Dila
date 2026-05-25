function bukaUndangan(){

  document.getElementById("content").style.display = "block";

  window.scrollTo({
    top: window.innerHeight,
    behavior: "smooth"
  });

  document.getElementById("musik").play();
}

/* COUNTDOWN */

const targetTanggal = new Date("Dec 20, 2026 08:00:00").getTime();

setInterval(function(){

  const sekarang = new Date().getTime();

  const selisih = targetTanggal - sekarang;

  const hari = Math.floor(selisih / (1000 * 60 * 60 * 24));

  const jam = Math.floor(
    (selisih % (1000 * 60 * 60 * 24))
    / (1000 * 60 * 60)
  );

  const menit = Math.floor(
    (selisih % (1000 * 60 * 60))
    / (1000 * 60)
  );

  const detik = Math.floor(
    (selisih % (1000 * 60))
    / 1000
  );

  document.getElementById("hari").innerHTML = hari;
  document.getElementById("jam").innerHTML = jam;
  document.getElementById("menit").innerHTML = menit;
  document.getElementById("detik").innerHTML = detik;

},1000);

/* UCAPAN */

function kirimUcapan(){

  const nama = document.getElementById("nama").value;

  const ucapan = document.getElementById("ucapan").value;

  if(nama == "" || ucapan == ""){
    alert("Isi nama dan ucapan dulu");
    return;
  }

  const hasil = document.getElementById("hasilUcapan");

  hasil.innerHTML += `
  
    <div class="ucapan-item">
      <h3>${nama}</h3>
      <p>${ucapan}</p>
    </div>

  `;

  document.getElementById("nama").value = "";
  document.getElementById("ucapan").value = "";
}