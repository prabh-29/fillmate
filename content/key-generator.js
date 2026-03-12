window.FillMateKeyGenerator = (() => {

    const generateKey = (input) => {

        let key = "";

        key = 
            getLabel(input) || 
            input.placeholder || 
            input.name ||
            input.id ||
            input.getAttribute("aria-label") ||
            ""; 

        return normalize(key); 
    }

    const getLabel = (input) => {

        if(input.labels && input.labels.length > 0){
            return input.labels[0].innerText;
        }

        const id = input.id; 

        if (id) {
            const label = document.querySelector(`label[for="${id}"`);
            if (label) return label.innerText; 
        }

        return "";
    }

    const normalize = (text) => {

        return text
            .toLowerCase()
            .replace(/[^a-z0-9 ]/g, "")
            .replace(/\s+/g, " ")
            .trim();

    }

    return {
        generateKey
    }; 
})(); 