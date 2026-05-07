const friends = [];

const nameInput = document.getElementById("nameInput");
const addButton = document.getElementById("addButton");
const friendList = document.getElementById("friendList");
const message = document.getElementById("message");
const friendCount = document.getElementById("friendCount");

addButton.addEventListener("click", addFriend);

// Functionality to add friends with the Enter key as well instead of just clicking the button.
nameInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        addFriend();
    }
});

function addFriend() {
    const name = nameInput.value.trim();

    if (name === "") {
        message.textContent = "Kirjoita ensin kaverin nimi.";
        return;
    }

    if (friends.length >= 10) {
        message.textContent = "Lista on täynnä. Kymmenen kaveria on jo lisätty.";
        return;
    }

    friends.push(name);

    updateList();

    nameInput.value = "";
    message.textContent = "Kaveri lisätty listalle.";

    if (friends.length === 10) {
        message.textContent = "Lista on valmis. Olet lisännyt 10 kaveria.";
        addButton.disabled = true;
        nameInput.disabled = true;
    }
}

function updateList() {
    friendList.innerHTML = "";

    for (let i = 0; i < friends.length; i++) {
        const listItem = document.createElement("li");
        listItem.textContent = `${i + 1}. ${friends[i]}`;
        friendList.appendChild(listItem);
    }

    friendCount.textContent = friends.length;
}