function getAlert() {
    alert("Hello, world!");
}

function beBigger() {
    getAlert();
    document.getElementById("TextPlace").style.fontSize = "2em";
}

function beFancy() {
    var textArea = document.getElementById("TextPlace");
    textArea.style.fontWeight = "bold";
    textArea.style.color = "blue";
    textArea.style.textDecoration = "underline";
}

function beBoring() {
    var textArea = document.getElementById("TextPlace");
    textArea.style.fontWeight = "normal";
    textArea.style.color = "black";
    textArea.style.textDecoration = "none";
}

function mooSuffix() {
    let textArea = document.getElementById("TextPlace");
    let text = textArea.value.toUpperCase();
}