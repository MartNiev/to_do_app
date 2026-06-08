function createList(listName) {
	let container = document.getElementById("openedTodoList");

	// Header

	let header = document.createElement("header");
	header.className = "listHeader";
	let h2 = document.createElement("h2");
	h2.id = "listHeaderContent";
	h2.textContent = listName;

	let optionsContainer = document.createElement("div");
	optionsContainer.id = "optionsContainer";
	let optionsBt = document.createElement("button");
	optionsBt.className = "transparentBt";
	optionsBt.setAttribute("onclick", "openOptions()");

	optionsContainer.appendChild(optionsBt);
	let buttonImage = document.createElement("img");
	buttonImage.src = "/static/images/three-dots.svg";
	buttonImage.className = "btImg";
	optionsBt.appendChild(buttonImage);

	header.appendChild(h2);
	header.appendChild(optionsContainer);

	// Form
	let form = document.createElement("form");
	form.id = "addItem";
	let input = document.createElement("input");
	input.type = "text";
	input.id = "newToDo";
	let button = document.createElement("button");
	button.type = "button";
	button.setAttribute("onclick", "addToDo()");

	button.textContent = "Create";
	form.appendChild(input);
	form.appendChild(button);

	// Table
	let table = document.createElement("table");
	table.id = "list";
	let tbody = document.createElement("tbody");
	tbody.id = "tbody";
	table.appendChild(tbody);

	container.appendChild(header);
	container.appendChild(form);
	container.appendChild(table);
}

function openList(listName) {
	let getStoredLists = JSON.parse(localStorage.getItem("lists"));
	let container = document.getElementById("openedTodoList").replaceChildren();

	let currentList;

	createList(listName);

	let idx = 0;

	for (const list of getStoredLists.lists) {
		if (list[listName]) {
			currentList = list[listName];

			localStorage.setItem(
				"currentList",
				JSON.stringify({ listName: Object.keys(list)[0], index: idx }),
			);
			break;
		}
		idx++;
	}

	for (const item of currentList) {
		let itemElem = createItem(item);

		const list = document.getElementById("tbody");
		list.appendChild(itemElem);
	}
}
