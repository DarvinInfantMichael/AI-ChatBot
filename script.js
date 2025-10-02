document.addEventListener('DOMContentLoaded', () => {
    const chatMessages=document.getElementById("chat-messages");
    const userInput=document.getElementById("user-input");
    const sendButton=document.getElementById("send-button");

    const botResponses={
        hello:"Hello! How can I assist you today?",
        hi:"Hi there! What can I do for you?",
        "how are you":"I'm just a bot, but thanks for asking! How can I help you?",
        help:"Sure! What do you need help with? I can chat about various topics!",
        bye:"Goodbye! Have a great day!",
        "what is your name":"I'm an AI ChatBot created to help and chat with you!",
        "who are you":"I'm your friendly AI assistant. Feel free to ask me anything!",
        thanks:"You're welcome! Is there anything else I can help you with?",
        "thank you":"You're welcome! Is there anything else I can help you with?",
        time:"I'm sorry, I don't have access to real-time data, but you can check your device's clock!",
        weather:"I don't have access to weather data, but you can check your local weather app!",
        joke:"Why don't scientists trust atoms? Because they make up everything! 😄",
        default:"I'm sorry, I don't understand. Can you please rephrase? You can try saying hello, asking for help, or asking me to tell a joke!"
    };

    function addMessage(message,isUser=false){
        const messageDiv=document.createElement("div");
        messageDiv.classList.add("message");
        messageDiv.classList.add(isUser?"user-message":"bot-message");

        const messageText=document.createElement("p");
        messageText.textContent=message;
        messageDiv.appendChild(messageText);
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop=chatMessages.scrollHeight;
    }

    function showTypingIndicator(){
        const typingDiv = document.createElement("div");
        typingDiv.classList.add("typing-indicator");
        typingDiv.id = "typing-indicator";
        
        for(let i = 0; i < 3; i++){
            const span = document.createElement("span");
            typingDiv.appendChild(span);
        }
        
        chatMessages.appendChild(typingDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function hideTypingIndicator(){
        const typingIndicator = document.getElementById("typing-indicator");
        if(typingIndicator){
            typingIndicator.remove();
        }
    }

    function getBotResponse(userMessage){
        const lowerCaseMessage=userMessage.toLowerCase();
        for(const [key,value] of Object.entries(botResponses)){
            if(lowerCaseMessage.includes(key)){
                return value;
            }
        }
        return botResponses.default;
    }

    function sendMessage(){
        const message = userInput.value.trim();
        if(message === '') return;

        // Add user message
        addMessage(message, true);
        
        // Clear input
        userInput.value = '';

        // Show typing indicator
        showTypingIndicator();

        // Get and add bot response after a short delay
        setTimeout(() => {
            hideTypingIndicator();
            const botResponse = getBotResponse(message);
            addMessage(botResponse, false);
        }, 1000);
    }

    // Event listeners
    sendButton.addEventListener('click', sendMessage);
    
    userInput.addEventListener('keypress', (e) => {
        if(e.key === 'Enter'){
            sendMessage();
        }
    });

    // Focus on input when page loads
    userInput.focus();
});
