// Function to handle sending a message
function sendMessage() {
    const input = document.getElementById("userInput");
    const message = input.value.trim(); // Remove extra spaces

    if (message === "") return; // Do nothing if input is empty

    addMessage(message, "user"); // Display user's message
    input.value = ""; // Clear input box

    // Simulate bot response after 1 second
    setTimeout(() => {
        const reply = generateReply(message);
        addMessage(reply, "bot"); // Display bot's reply
    }, 1000);
}

// Function to display a message in the chatbox
function addMessage(text, sender) {
    const chatBox = document.getElementById("chatBox");
    const messageDiv = document.createElement("div");

    messageDiv.classList.add("message", sender); // Add user/bot class
    messageDiv.innerText = text; // Set message text
    chatBox.appendChild(messageDiv); // Append to chatbox

    // Auto-scroll to the latest message
    chatBox.scrollTop = chatBox.scrollHeight;
}

// Function to generate bot replies
function generateReply(userMessage) {
    const message = userMessage.toLowerCase(); // Convert to lowercase for comparison

    if (message.includes("hello") || message.includes("hi")) {
        return "Hello! 😊 How can I help you today?";
    } 
    else if (message.includes("how are you")) {
        return "I'm just a bot, but I'm functioning perfectly! 🤖";
    } 
    else if (message.includes("your name")) {
        return "I'm your AI assistant, created using HTML, CSS, and JavaScript!";
    } 
    else {
        return "That's interesting! Tell me more about it.";
    }
}