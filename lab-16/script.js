let task = document.getElementById("task");
let add = document.getElementById("add");
let list = document.getElementById("list");
let error = document.getElementById("error");
let clear = document.getElementById("clear");
let empty = document.getElementById("empty");

let total = document.getElementById("total");
let completed = document.getElementById("completed");
let remaining = document.getElementById("remaining");

function checkList() {
    if (list.children.length == 0) {
        empty.textContent = "Список завдань порожній";
    } else {
        empty.textContent = "";
    }

    let count = list.children.length;
    let done = list.querySelectorAll(".done").length;

    total.textContent = count;
    completed.textContent = done;
    remaining.textContent = count - done;
}

add.addEventListener("click", function() {
    let text = task.value.trim();

    if (text == "") {
        error.textContent = "Введіть завдання!";
    } else {
        let li = document.createElement("li");

        let check = document.createElement("input");
        check.type = "checkbox";

        let span = document.createElement("span");
        span.textContent = text;

        check.addEventListener("change", function() {
            span.classList.toggle("done");
            checkList();
        });

        let del = document.createElement("button");
        del.textContent = "Видалити";

        del.addEventListener("click", function() {
            li.remove();
            checkList();
        });

        li.appendChild(check);
        li.appendChild(span);
        li.appendChild(del);
        list.appendChild(li);

        task.value = "";
        error.textContent = "";
        checkList();
    }
});

clear.addEventListener("click", function() {
    list.innerHTML = "";
    checkList();
});