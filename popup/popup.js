document.getElementById("autofill").onclick = async () => {

    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    chrome.tabs.sendMessage(tab.id, {
        type: "FILLMATE_TRIGGER"
    });

};

document.getElementById("import").onclick = async () => {

    const fileInput = document.getElementById("jsonFile");

    if (!fileInput.files.length) return;

    const file = fileInput.files[0];

    const text = await file.text();

    let json;

    try {
        json = JSON.parse(text);
    } catch {
        updateStatus("Invalid JSON");
        return;
    }

    chrome.storage.local.get(["autofill_data"], (result) => {

            const existing = result.autofill_data || {};

            const merged = mergeData(existing, json);

            chrome.storage.local.set({
                autofill_data: merged
            });
            updateStatus("Import merged successfully");
        });

};

const mergeData = (existing, incoming) => {

    const result = { ...existing };

    Object.keys(incoming).forEach(key => {

        const newValues = Array.isArray(incoming[key])
            ? incoming[key]
            : [incoming[key]];

        if (!result[key]) {

            result[key] = {
                aliases: [key],
                values: [...new Set(newValues)]
            };

        } else {

            const entry = result[key];

            if (!entry.aliases) entry.aliases = [key];
            if (!entry.values) entry.values = [];

            entry.values = [...new Set([...entry.values, ...newValues])];

        }

    });

    return result;

}

const updateStatus = msg => {
    document.getElementById("status").innerText = msg;
}