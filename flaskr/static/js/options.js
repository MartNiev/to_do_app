function openOptions() {
	let container = document.getElementById("optionsContainer");

	let popUp = document.createElement("div");
	popUp.className = "optionsPopUp";

	let xClose = closeButton("optionsPopUp");

	let optionButtons = document.createElement("div");
	optionButtons.className = "optionButtons";

	let deleteOption = document.createElement("button");
	deleteOption.type = "button";
	deleteOption.setAttribute("onclick", "deleteList()");
	deleteOption.textContent = "Delete List";
	deleteOption.className = "options";

	let changeNameOption = document.createElement("button");
	changeNameOption.type = "button";
	changeNameOption.setAttribute("onclick", "createChangeInput()");
	changeNameOption.textContent = "Change List Name";
	changeNameOption.className = "options";

	optionButtons.appendChild(deleteOption);
	optionButtons.appendChild(changeNameOption);

	popUp.appendChild(xClose);
	popUp.appendChild(optionButtons);

	container.appendChild(popUp);
}

function deleteList() {
	let currentList = JSON.parse(localStorage.getItem("currentList"));

	let newArr = getStoredLists.lists.filter((obj) => obj.listName != currentList.listName);

	let listElem = document.getElementById(currentList.listName);
	listElem.remove();

	getStoredLists.lists = newArr;

	updateList(getStoredLists);

	closePopUp("optionsPopUp");
}

function createChangeInput() {
	let listHeaderContainer = document.getElementsByClassName("listHeader")[0];

	let listHeader = document.getElementById("listHeaderContent");
	let storeHeader = listHeader;

	let changeContainter = document.createElement("div");
	changeContainter.className = "changeContainter";

	let changeNameInput = document.createElement("input");
	changeNameInput.type = "text";
	changeNameInput.placeholder = listHeader.textContent;
	changeNameInput.id = "changeNameInput";

	let button = document.createElement("button");
	button.type = "button";
	button.textContent = "Save";
	button.setAttribute("onclick", "changeName()");

	changeContainter.appendChild(changeNameInput);
	changeContainter.appendChild(button);

	listHeaderContainer.replaceChild(changeContainter, listHeader);
	changeNameInput.focus();

	console.log(listHeader);

	closePopUp("optionsPopUp");
}

function changeName() {
	let currentList = JSON.parse(localStorage.getItem("currentList"));
	let input = document.getElementById("changeNameInput");
	let newValue = input.value;

	let list = document.getElementById(currentList.listName);

	let obj = getStoredLists.lists[currentList.index];

	delete obj.listName;

	obj[newValue] = obj[currentList.listName];
	obj["listName"] = newValue;

	delete obj[currentList.listName];
	updateList(getStoredLists);

	list.textContent = newValue;

	openList(newValue);
}
