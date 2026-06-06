
function generateQR() {
    let qrText = document.getElementById("qrText").value;
    let qrImage = document.getElementById("qrImage");

    if(qrText.trim() === ""){
        alert("Please enter text or URL");
        return;
    }

    qrImage.src =
    "https://api.qrserver.com/v1/create-qr-code/?size=250x250&data="
    + encodeURIComponent(qrText);

    qrImage.style.display = "block";
}
