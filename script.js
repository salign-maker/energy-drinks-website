// FORM FUNCTIONALITY
const form = document.getElementById("drinkForm");
const drinkList = document.getElementById("drinkList");

if (form) {
  form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("drinkName").value;
    const flavor = document.getElementById("flavor").value;

    const li = document.createElement("li");
    li.textContent = name + " - " + flavor;

    // DELETE BUTTON
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Remove";

    deleteBtn.addEventListener("click", function() {
      li.remove();
    });

    li.appendChild(deleteBtn);
    drinkList.appendChild(li);

    form.reset();
  });
}


// TOGGLE BUYING GUIDE (only if exists)
const toggleBtn = document.getElementById("toggleGuide");
const guide = document.getElementById("guide");

if (toggleBtn && guide) {
  toggleBtn.addEventListener("click", function() {
    if (guide.style.display === "none") {
      guide.style.display = "block";
    } else {
      guide.style.display = "none";
    }
  });
}