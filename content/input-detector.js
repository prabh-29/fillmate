window.FillMateInputDetector = ( () => {

    const detectFields = () => {

        const inputs = Array.from(document.querySelectorAll("input, textarea, select"));

        const fields = []; 

        inputs.forEach(input => {

            const type = (input.type || input.tagName).toLowerCase(); 

            if(shouldIgnore(type)) return; 

            const key = window.FillMateKeyGenerator.generateKey(input);

            fields.push({
                element: input, 
                type: type,
                key: key
            });
        });

        return fields;
    }

    const shouldIgnore = (type) => {
        const ignored = [
            "hidden",
            "submit",
            "button",
            "file",
            "image",
            "reset"
        ];

        return ignored.includes(type);
    }

    return {
        detectFields
    };
})();