window.FillMateAssistant = ( () => {

    let assistant = null;

    const init = () => {

        if (assistant) return;

        assistant = document.createElement("div");
        assistant.id = "fillmate-assistant";
        assistant.innerText = "⚡";

        document.body.appendChild(assistant);

        makeDraggable(assistant);

        assistant.addEventListener("click", () => {
            window.FillMateSearchUI.open();
        });

    }

    const makeDraggable = el => {

        let isDragging = false;
        let offsetX = 0;
        let offsetY = 0;

        el.addEventListener("mousedown", (e) => {

            isDragging = true;

            offsetX = e.clientX - el.offsetLeft;
            offsetY = e.clientY - el.offsetTop;

        });

        document.addEventListener("mousemove", (e) => {

            if (!isDragging) return;

            el.style.left = e.clientX - offsetX + "px";
            el.style.top = e.clientY - offsetY + "px";

        });

        document.addEventListener("mouseup", () => {
            isDragging = false;
        });

    }

    return {
        init
    };

})();