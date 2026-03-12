console.log("FillMate content script loaded"); 

window.FillMateDOMObserver.start(); 

chrome.runtime.onMessage.addListener(async (message, sender, sendResponse) => {
  
    if (message.type === "FILLMATE_TRIGGER") {
        console.log("FillMate Triggered"); 

        const fields = window.FillMateInputDetector.detectFields();

        console.log("Detected Fields:", fields); 

        startLearning(fields);

        await window.FillMateAutofillEngine.autofill(fields);

        window.FillMateAssistant.init();
    }
}); 

const startLearning = fields => {
    fields.forEach(field => {

        const input = field.element;

        input.addEventListener("blur", async () => {

            const value = input.value?.trim();

            if (!value) return;

            const key = field.key;

            await window.FillMateStorage.addValue(key, value);

            console.log("Stored value:", key, value);

        });

    });
};