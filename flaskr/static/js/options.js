function openOptions() {
	let container = document.getElementById("optionsContainer");

	let popUp = document.createElement("div");
	popUp.className = "optionsPopUp";

	let xClose = closeButton("optionsPopUp");

	let deleteOption = document.createElement("button");
	deleteOption.type = "button";
	deleteOption.setAttribute("onclick", "deleteList()");
	deleteOption.textContent = "Delete List";

	let changeNameOption = document.createElement("button");
	changeNameOption.type = "button";
	changeNameOption.setAttribute("onclick", "changeName()");
	changeNameOption.textContent = "Change List Name";

	popUp.appendChild(xClose);
	popUp.appendChild(deleteOption);
	popUp.appendChild(changeNameOption);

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

function changeName() {
	let currentList = JSON.parse(localStorage.getItem("currentList"));

	let obj = getStoredLists.lists[currentList.index];

	delete obj.listName;

	obj["Other"] = obj[currentList.listName];
	obj["listName"] = "Other";

	delete obj[currentList.listName];

	updateList(getStoredLists);

	closePopUp("optionsPopUp");
}
