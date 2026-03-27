document.addEventListener("click", (event) => {
  const id = event.target.dataset.id;
  if (event.target.dataset.type === "remove") {
    remove(id).then(() => {
      event.target.closest("li").remove();
    });
  } else if (event.target.dataset.type === "update") {
    setModalWindow(id);
  }
});

async function remove(id) {
  await fetch(`/${id}`, {
    method: "DELETE",
  });
}

function setModalWindow(id) {
  const li = event.target.closest("li");

  const currentText = li.querySelector("span").textContent;

  const editWindow = document.createElement("div");

  const form = document.createElement("form");
  form.classList.add(
    "list-group-item",
    "d-flex",
    "justify-content-between",
    "align-items-center",
  );

  const inputText = document.createElement("input");
  inputText.setAttribute("type", "text");
  inputText.setAttribute("value", currentText.trim());

  const buttons = document.createElement("span");
  buttons.classList.add("d-flex", "gap-1");

  const saveButton = document.createElement("button");
  saveButton.textContent = "save";
  saveButton.classList.add("btn", "btn-success");
  saveButton.setAttribute("type", "button");
  saveButton.addEventListener("click", (e) => {
    e.preventDefault();
    const newText = inputText.value.trim();
    if (newText) {
      update(id, newText).then(() => {
        li.querySelector("span").textContent = newText;
      });
    }
    editWindow.replaceWith(li);
  });

  const cancelButton = document.createElement("button");
  cancelButton.textContent = "cancel";
  cancelButton.classList.add("btn", "btn-danger");
  cancelButton.setAttribute("type", "button");
  cancelButton.addEventListener("click", () => editWindow.replaceWith(li));

  editWindow.appendChild(form);
  buttons.append(saveButton, cancelButton);
  form.append(inputText, buttons);

  li.replaceWith(editWindow);
}

async function update(id, newText) {
  await fetch(`/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json;charset=utf-8",
    },
    body: JSON.stringify({ title: newText }),
  });
}
