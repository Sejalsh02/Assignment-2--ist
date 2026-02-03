window.onload = function () {

  let svg = document.getElementById("box");
  let drawing = false;
  let line;

  svg.addEventListener("mousedown", function (e) {
    drawing = true;

    line = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "polyline"
    );

    line.setAttribute("points", e.offsetX + "," + e.offsetY);
    line.setAttribute("stroke", "black");
    line.setAttribute("fill", "none");
    line.setAttribute("stroke-width", "2");

    svg.appendChild(line);
  });

  svg.addEventListener("mousemove", function (e) {
    if (drawing) {
      let points = line.getAttribute("points");
      line.setAttribute(
        "points",
        points + " " + e.offsetX + "," + e.offsetY
      );
    }
  });

  svg.addEventListener("mouseup", function () {
    drawing = false;
  });

  svg.addEventListener("mouseleave", function () {
    drawing = false;
  });

};