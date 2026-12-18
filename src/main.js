import { toCents } from "./money.js";
import renderer from "./render.js";

const expenses = [];

document.querySelector("#addBtn").addEventListener("click", () => {
  const message = document.querySelector("#message");
  message.textContent = "";
  message.classList.remove("err");

  try {
    const description = document.querySelector("#desc").value.trim()
    if (!description) {
      throw new Error("Please enter a description.");
    }
    const cents = toCents(document.querySelector("#amount").value);
    const category = document.querySelector("#category").value;

    expenses.push({ description, cents, category });

    renderer.renderRows(expenses);
    renderer.renderSummary(expenses);

    document.querySelector("#desc").value = "";
    document.querySelector("#amount").value = "";
  } catch (error) {
    message.textContent = error.message;
    message.classList.add("err");
  }
});