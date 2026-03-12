chrome.action.onClicked.addListener((tab) => {
  chrome.tabs.sendMessage(tab.id, { type: "FILLMATE_TRIGGER" });
});

chrome.commands.onCommand.addListener((command) => {
  if (command === "trigger_autofill") {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if(tabs.length > 0){
          chrome.tabs.sendMessage(tabs[0].id, { type: "FILLMATE_TRIGGER" });
        }
    });
  }
});