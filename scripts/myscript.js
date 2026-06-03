function mesajGonder() {
    alert("Mesajınız La Reine ekibine ulaştı. En kısa sürede dönüş yapacağız!");
}

function kuponUygula() {
    
    var kod = document.getElementById("kuponInput").value;
    if (kod === "LAREINE20") {
        alert("Kupon başarıyla uygulandı! %20 indirim yapıldı.");
        document.getElementById("toplamFiyat").innerHTML = "Toplam: 1.320 TL";
    } else {
        alert("Geçersiz kupon kodu!");
    }
}