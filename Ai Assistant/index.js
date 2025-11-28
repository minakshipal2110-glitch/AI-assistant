let btn=document.querySelector("#btn")
let content=document.querySelector("#content")


function speak(text){
    let text_speak = new SpeechSynthesisUtterance(text);
    text_speak.volume = 1 
    text_speak.rate = 1  
    text_speak.pitch = 1  
    text_speak.lang = "hi-GB"
    window.speechSynthesis.speak(text_speak)
}

function wishMe(){
    let day = new Date();
    let hours = day.getHours();
    if(hours >= 0 && hours < 12){
        speak("Good Morning Sir & Mam");
    }
     else if(hours >= 12 && hours < 16){
        speak("Good Afternoon Sir & Mam");
    } else {
        speak("Good Evening Sir & Mam");
    }
}
window.addEventListener('load',()=>{
   wishMe()
})
let speechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = new speechRecognition();
recognition.onresult = (event) => {
    let currentIndex = event.resultIndex;
    let transcript = event.results[currentIndex][0].transcript;
    content.innerText = transcript;
    takeCommand(transcript.toLowerCase());
}
btn.addEventListener("click", () => {
    recognition.start()
    
})
function takeCommand(message) {

    if (message.includes("hello")) {
        speak("Hello Sir & Mam, what can I help you with?");
    
    }
    else if (message.includes("hey")) {
        speak("Hello Sir & Mam, what can I help you with?");
    
    }
    else if (message.includes("kaise ho")) {
        speak("mai thik hu btaiye mai aapki kya madat kar sakti hu");
    
    
    }
    else if (message.includes("kya hal hai")) {
        speak("mai thik hu btaiye mai aapki kya madat kar sakti hu");
    
    }
    else if (message.includes("how are you")) {
        speak("i am fine ,what's about you?");
    
    }
    else if (message.includes("who are you")) {
        speak("I am a virtual assistant, created by Ai webforce team.");
    }else if (message.includes("open youtube")) {
        speak("Opening YouTube...");
        window.open("https://www.youtube.com/", "_blank");
    } 
    else if (message.includes("open google")) {
        speak("Opening Google...");
        window.open("https://google.com/", "_blank");
    } 
    else if (message.includes("open facebook")) {
        speak("Opening Facebook...");
        window.open("https://facebook.com/", "_blank");
    } 
    else if (message.includes("open instagram")) {
        speak("Opening Instagram...");
        window.open("https://instagram.com/", "_blank");
    }

    else if (message.includes("hindi song ")) {
        speak("hindi song kumar sanu");
        window.open("https://www.youtube.com/results?search_query=kumar sanu", "_blank");
    }
    else if (message.includes("new songs ")) {
        speak("new songs");
        window.open("https://www.youtube.com/results?search_query=new+songs", "_blank");
    }

else if (message.includes("open calculator")) {
    speak("Opening calculator...");
    window.open("calculator://");
} else if (message.includes("open whatsapp")) {
    speak("Opening WhatsApp...");
    window.open("whatsapp://");
} else if (message.includes("what is your father name")) {
    speak("Mr. Satpal singh ji.");
}    else if (message.includes("time")) {
    let time = new Date().toLocaleString(undefined, {hour: "numeric", minute: "numeric"});
    speak(time);
} else if (message.includes("what is your sister name")) {
    speak("Monika pal.");
} else if (message.includes("date")) {
    let date = new Date().toLocaleString(undefined, {day: "numeric", month: "short"});
    speak(date);
}else {
    let finalText = "This is what I found on the internet regarding " + message.replace("ira", "")||replace("Aira", "");

    speak(finalText);
    window.open(`https://www.google.com/search?q=${message.replace("Aira", "")}`, "_blank");
}

}

