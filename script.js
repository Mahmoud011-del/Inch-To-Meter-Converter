const btn = document.querySelector(".calculate");

function convertInchesToMeters() {

    let inches = document.getElementById("inches").value;

    let meters = inches * 0.0254;

    document.querySelector(".the-result h4").innerText =
        meters + " meters";
}
btn.onclick = convertInchesToMeters