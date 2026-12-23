export function initCreator(add) {
  const strand = document.querySelector("#strand");
  const bases = [...document.querySelectorAll("input[name=base]")];
  const fruits = [...document.querySelectorAll("[data-fruit]")];
  const undo = document.querySelector("#undo");
  const reset = document.querySelector("#reset");
  const save = document.querySelector("#save");
  const selection = [];
  const baseIndex = () => bases.findIndex(input => input.checked);
  const names = () => selection.map(i => fruits[i].dataset.fruit);

  function draw() {
    const count = selection.length;
    strand.ownerSVGElement.dataset.base = baseIndex();
    strand.replaceChildren();
    // Distribute the larger fruit beads around the midpoint of a circular strand.
    function place(angle, fruit) {
      const element = document.createElementNS("http://www.w3.org/2000/svg", fruit === undefined ? "circle" : "use");
      if (fruit === undefined) {
        element.setAttribute("r", "7");
        element.setAttribute("fill", "url(#bead)");
      } else {
        element.setAttribute("href", `#fruit${fruit}`);
      }
      element.setAttribute("transform", `translate(${240 + 186 * Math.sin(angle)} ${120 + 186 * Math.cos(angle)})`);
      strand.append(element);
    }
    selection.forEach((fruit, i) => place((i - (count - 1) / 2) * .2, fruit));
    for (let angle = count * .1 + .04; angle < 2.24; angle += .08) {
      place(angle);
      place(-angle);
    }
    document.querySelector("#selection").textContent = count ? `${count}/7 · ${names().join(" → ")}` : "Wybierz pierwszy owoc.";
    undo.disabled = reset.disabled = save.disabled = count === 0;
    fruits.forEach(button => button.disabled = count === 7);
  }

  bases.forEach(input => input.onchange = draw);
  fruits.forEach((button, i) => button.onclick = () => { selection.push(i); draw(); });
  undo.onclick = () => { selection.pop(); draw(); };
  reset.onclick = () => { selection.length = 0; draw(); };
  save.onclick = () => add({ base: bases[baseIndex()].value, fruits: names() });
  draw();
}
