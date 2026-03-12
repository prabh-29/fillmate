window.FillMateSearchUI = ( () => {

    let panel = null;
    let focusedInput = null;

    const open = () => {

        if (panel) return;

        focusedInput = document.activeElement;

        panel = document.createElement("div");
        panel.id = "fillmate-search-panel";

        const input = document.createElement("input");
        input.placeholder = "Search autofill...";

        const results = document.createElement("div");
        results.id = "fillmate-results";

        panel.appendChild(input);
        panel.appendChild(results);

        document.body.appendChild(panel);

        input.focus();

        input.addEventListener("input", async () => {

            const query = input.value.toLowerCase();

            const data = await window.FillMateStorage.getData();

            results.innerHTML = "";

            Object.keys(data).forEach(key => {

                if (!key.includes(query)) return;

                const entry = data[key];

                entry.values.forEach(value => {

                    const item = document.createElement("div");
                    item.className = "fillmate-result";

                    item.innerText = key + " → " + value;

                    item.onclick = () => {

                        if (focusedInput) {

                            focusedInput.value = value;

                            focusedInput.dispatchEvent(new Event("input", { bubbles: true }));
                            focusedInput.dispatchEvent(new Event("change", { bubbles: true }));

                        }

                        close();

                    };

                    results.appendChild(item);

                });

            });

        });

    }

    function close() {

        if (!panel) return;

        panel.remove();
        panel = null;

    }

    return {
        open,
        close
    };

})();