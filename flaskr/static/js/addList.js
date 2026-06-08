function closeButton(popUpClassName) {
	let xClose = document.createElement("button");
	xClose.className = "xCloseButton";
	xClose.setAttribute("onclick", `closePopUp('${popUpClassName}')`);

	let xCloseImg = document.createElement("img");
	xCloseImg.className = "xCloseImg";
	xCloseImg.src = "static/images/close.svg";
	xClose.appendChild(xCloseImg);

	return xClose;
}

function createWindow() {
	let windowContainer = document.getElementById("popWindow");

	let popUpPage = document.createElement("div");
	popUpPage.className = "popUpPage";

	let window = document.createElement("div");
	window.className = "addMenu";

	let form = document.createElement("form");
	form.className = "newListForm";

	let xClose = closeButton("popUpPage");

	let label = document.createElement("label");
	label.htmlFor = "newListForm";
	label.textContent = "New To Do List";

	let input = document.createElement("input");
	input.type = "text";
	input.id = "listName";

	let button = document.createElement("button");
	// button.type = "button";
	button.textContent = "Submit";
	button.setAttribute("onclick", "handleSubmit()");

	window.appendChild(xClose);
	window.appendChild(form);
	form.appendChild(label);
	form.appendChild(input);
	form.appendChild(button);
	popUpPage.appendChild(window);

	windowContainer.appendChild(popUpPage);
}

function closePopUp(className) {
	document.getElementsByClassName(className)[0].remove();
}

function addList() {
	createWindow();
}

function handleSubmit() {
	let listName = document.getElementById("listName");

	let newList = {};
	newList[listName.value] = [];

	let getStoredLists = JSON.parse(localStorage.getItem("lists"));
	getStoredLists.lists.push(newList);

	localStorage.setItem("lists", JSON.stringify(getStoredLists));
}
