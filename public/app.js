document.addEventListener("click", (event) => {
  if (event.target.dataset.type === "remove") {
    const id = event.target.dataset.id;

    remove(id).then(() => {
      event.target.closest("li").remove();
    });
  } else if (event.target.dataset.type === "update") {
    const id = event.target.dataset.id;
    const newText = prompt("Введите новый текст").trim();

    update(id, newText).then(() => {
      const li = event.target.closest("li");
      li.querySelector("span").textContent = newText;
    });
  }
});

async function remove(id) {
  await fetch(`/${id}`, {
    method: "DELETE",
  });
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
