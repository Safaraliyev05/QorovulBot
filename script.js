function switchMode() {
    let body = document.body;
    let btn = document.getElementById("modeBtn");

    body.classList.toggle("dark");

    if (body.classList.contains("dark")) {
        btn.innerText = "Switch to Day Mode";
    } else {
        btn.innerText = "Switch to Night Mode";
    }
}
