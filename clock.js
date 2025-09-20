



let isim = prompt("admin robot?");
if (isim !== null && isim.trim() !== "") {
  document.getElementById("myName").textContent = isim;
} else {
  document.getElementById("myName").textContent = "Ziyaretçi";
}


function showTime() {
  let tarih = new Date();
  let saat = tarih.getHours();
  let dakika = tarih.getMinutes();
  let saniye = tarih.getSeconds();
  
   
 
  saat = saat < 10 ? "0" + saat : saat;
  dakika = dakika < 10 ? "0" + dakika : dakika;
  saniye = saniye < 10 ? "0" + saniye : saniye;

  let zaman = `${saat}:${dakika}:${saniye}`;
  document.getElementById("myClock").textContent = zaman;

  setTimeout(showTime, 1000); 
}


showTime();
