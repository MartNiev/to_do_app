let inc = 0;

let getStoredLists = JSON.parse(localStorage.getItem("lists"));

if (!getStoredLists) {
	let listObject = {
		lists: [
			{ "Shopping List": ["Toiletries", "Phone Charger", "Clothes"] },
			{ Bills: ["Mortgage", "Utilities", "Car", "Insurance", "Cell Phone"] },
			{ Groceries: ["Chicken", "Beef", "Rice", "Potatoes", "Beans"] },
			{ Chores: ["Pay Bills", "Mow the Loan", "Work On Project"] },
		],
	};

	let storedLists = localStorage.setItem("lists", JSON.stringify(listObject));

	loadLists(listObject);
} else {
	loadLists(getStoredLists);
}

function loadLists(listObject) {
	let container = document.getElementById("listNamesContainer");

	listObject.lists.forEach((list) => {
		let listName = Object.keys(list)[0];
		let button = document.createElement("button");
		button.className = "listName";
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
	let allList = getStoredLists;

	if (isNewItem) {
		allList.lists[listIdx][listName].push(itemContent);

		localStorage.setItem("lists", JSON.stringify(allList));
	}

	checkBox.addEventListener("click", () => {
		item.classList.add("removeAnimation");
		item.addEventListener("animationend", () => {
			let deletedItem = item.id;

			let deleteContent = item.lastChild.firstChild.textContent;
			let currentList = allList.lists[listIdx][listName];

			let newArray = currentList.filter((word) => word !== deleteContent);

			allList.lists[listIdx][listName] = newArray;

			localStorage.setItem("lists", JSON.stringify(allList));

			item.remove();

			let table = document.getElementById("tbody");
			let items = table.children;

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
