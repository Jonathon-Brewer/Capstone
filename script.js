const toggleButtons = document.querySelectorAll(".toggle-button");

if (toggleButtons.length > 0) {

    toggleButtons.forEach(function(toggleButton){

        const contentId = toggleButton.getAttribute("aria-controls");
        const contentDetails = document.querySelector("#" + contentId);
        const showText = toggleButton.getAttribute("data-show-text");
        const hideText = toggleButton.getAttribute("data-hide-text");
        toggleButton.addEventListener("click", function(){
            if(contentDetails.hidden){
                contentDetails.hidden = false;
                toggleButton.textContent = hideText;
                toggleButton.setAttribute("aria-expanded", "true");
            }else {
                contentDetails.hidden = true;
                const media= contentDetails.querySelector("audio, video");
                if (media) {
                    media.pause();
                }
                toggleButton.textContent = showText;
                toggleButton.setAttribute("aria-expanded", "false");
            }
        });
    });

    const closeAllButton = document.querySelector("#closeAllButton");

    if (closeAllButton) {
        closeAllButton.addEventListener("click", function(){

        toggleButtons.forEach(function(toggleButton){

            const contentId = toggleButton.getAttribute("aria-controls");
            const contentDetails = document.querySelector("#" + contentId);

            if (contentDetails) {
    contentDetails.hidden = true;

    const media = contentDetails.querySelector("audio, video");

    if (media) {
        media.pause();
    }
}

            toggleButton.textContent = toggleButton.getAttribute("data-show-text");
            toggleButton.setAttribute("aria-expanded", "false");

        });
    });
    }
}
const contactForm = document.querySelector("#contactForm");
const nameInput = document.querySelector("#name");
const messageInput = document.querySelector("#message");
if (contactForm) {
contactForm.addEventListener("submit", function(event) {
    
    event.preventDefault();
    let isValid = true;
    const nameError = document.querySelector("#nameError");
    const messageError = document.querySelector("#messageError");
    nameError.textContent = "";
    messageError.textContent ="";
    if (nameInput.value.trim() === ""){
        nameError.textContent = "Please enter your name. ";
        isValid = false;
    }
    if(messageInput.value.trim() === "") {
        messageError.textContent = "Please enter a message.";
        isValid = false;
    }
    if (isValid) {
        const subject = "Portfolio Contact form";
        const body = "Name: " + nameInput.value +
            "\n\nMessage: " + messageInput.value;

        window.location.href = "mailto:jonabrewer@my.lonestar.edu" +
            "?subject=" + encodeURIComponent(subject) +
            "&body=" + encodeURIComponent(body);
    }

    });
}