const formEl = document.querySelector("form");
const wordToSpellEl = document.getElementById("word");
const typeEl = document.getElementById("type");

formEl.addEventListener("submit", (e) => {
  //console.log('search clicked');
  e.preventDefault();
  spell();
});

wordToSpellEl.addEventListener("keyup", spell);
typeEl.addEventListener("change", spell);

function spell() {
  const wordToSpell = document.getElementById("word").value;
  console.log("wordToSpell :>> ", wordToSpell);
  //   if (wordToSpell === "") {
  //     console.log("empty string");
  //     document.getElementById("errorText").classList.remove("hidden");
  //     wordToSpellEl.classList.add("error");
  //     setTimeout(() => {
  //       document.getElementById("errorText").classList.add("hidden");
  //       wordToSpellEl.classList.remove("error");
  //     }, 2000);
  //     return; //exit from the subtim function
  //   }

  //spelling
  const type = typeEl.value;
  var dict;
  switch (type) {
    case "USMilitary":
      dict = USMilitary;
      break;
    case "PLNames":
      dict = PL;
      break;
    case "ENNames":
      dict = EN;
      break;
    default:
      dict = USMilitary;
  }

  let outputHTML = "<table>";
  for (let index = 0; index < wordToSpell.length; index++) {
    const element = wordToSpell[index];
    //console.log(PLNames[element] ? PLNames[element] : element);
    let rowHTML = `<tr><td class="left">${element}</td><td>${
      dict[element.toLowerCase()] ? dict[element.toLowerCase()] : element
    }</td></tr>`;
    outputHTML += rowHTML;
  }
  outputHTML += "</table>";
  document.getElementById("output").innerHTML = outputHTML;
}
