const socket = io();

let username = localStorage.getItem("username");

document.getElementById("currentUser").innerText = "Logged in as: " + username;

function sendMessage() {

    let message = document.getElementById("message").value;

    if (message != "") {

        let data = {
            user: username,
            message: message,
            time: new Date().toLocaleTimeString()
        };

        socket.emit("chat message", data);

        document.getElementById("message").value = "";
    }
}

socket.on("chat message", (data) => {

    let messages = document.getElementById("messages");

    let newMessage = document.createElement("p");

    newMessage.innerText =
        data.user + ": " + data.message + " (" + data.time + ")";

    messages.appendChild(newMessage);

});