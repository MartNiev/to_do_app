function openOptions() {
	let container = document.getElementById("optionsContainer");

	let popUp = document.createElement("div");
	popUp.className = "optionsPopUp";

	let xClose = closeButton("optionsPopUp");

	let deleteOption = document.createElement("button");
	deleteOption.type = "button";
	deleteOption.setAttribute("onclick", "deleteList()");
	deleteOption.textContent = "Delete List";

	popUp.appendChild(xClose);
	popUp.appendChild(deleteOption);

	container.appendChild(popUp);
}

function deleteList() {
	let currentList = JSON.parse(localStorage.getItem("currentList"));

	console.log(currentList);
}
