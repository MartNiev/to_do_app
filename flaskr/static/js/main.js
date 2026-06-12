let inc = 0;

let getStoredLists;

async function requestLists() {
	try {
		let response = await fetch("/api/loadLists", { method: "GET" });
		let data = await response.json();

		if (!response.ok) throw error;

		if (!getStoredLists) {
			if (!data.success) {
				getStoredLists = data;
				loadLists(data);
			} else {
				alert("No List found");
			}
		}
		return data;
	} catch (error) {
		console.log("Error Occured:", error.message);
	}
}

requestLists();

async function updateList(updateObject) {
	try {
		let response = await fetch("/api/updateList", {
			method: "PUT",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(updateObject),
		});

		if (!response.ok) throw error;
	} catch (error) {
		console.log("Error:", error.message);
	}
}

function loadLists(listObject) {
	let container = document.getElementById("listNamesContainer");

	listObject.lists.forEach((list) => {
		let listName = list.listName;
		let button = document.createElement("button");
		button.className = "listName";
		button.id = listName;
		button.setAttribute("onclick", `openList('${listName}')`);
		button.textContent = listName;

		container.appendChild(button);
	});
}

function createItem(itemContent, isNewItem = false) {
	const item = document.createElement("tr");
	item.className = "items";
	item.id = inc++;

	const tdCheckBox = document.createElement("td");
	tdCheckBox.className = "checkbox";

	const checkBox = document.createElement("input");
	checkBox.type = "checkbox";

	let listInfo = JSON.parse(localStorage.getItem("currentList"));
	let listName = listInfo.listName;
	let listIdx = listInfo.index;

	// Adds new item
	if (isNewItem) {
		getStoredLists.lists[listIdx][listName].push(itemContent);
		updateList(getStoredLists);
	}

	checkBox.addEventListener("click", () => {
		item.classList.add("removeAnimation");
		item.addEventListener("animationend", () => {
			let deletedItem = item.id;

			let deleteContent = item.lastChild.firstChild.textContent;
			let currentList = getStoredLists.lists[listIdx][listName];
			let newArray = currentList.filter((word) => word !== deleteContent);
			getStoredLists.lists[listIdx][listName] = newArray;

			updateList(getStoredLists);

			item.remove();
			let table = document.getElementById("tbody");
			let items = table.children;

			// Shift Animation After Deleting
			for (const item of items) {
				if (item.id >= deletedItem) {
					item.classList.add("shiftAnimation");
					item.addEventListener("animationend", () => {
						item.classList.remove("shiftAnimation");
					});
				}
			}
		});
	});

	tdCheckBox.appendChild(checkBox);

	const itemText = document.createElement("td");
	itemText.textContent = itemContent;
	itemText.className = "toDoText";

	item.appendChild(tdCheckBox);
	item.appendChild(itemText);

	return item;
}

function addToDo() {
	const todoElem = document.getElementById("newToDo");
	const todoInput = todoElem.value;
	todoElem.value = "";

	if (!todoInput) return alert("Enter an Item");

	let item = createItem(todoInput, true);

	const list = document.getElementById("tbody");
	list.appendChild(item);
}
