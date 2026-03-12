window.FillMateAutofillEngine = ( () => {

    const autofill = async (fields) => {

        const data = await window.FillMateStorage.getData();

        fields.forEach(field => {

            const match = findBestMatch(field.key, data);

            if (!match) return;

            const value = match.values[0];

            if (!field.element.value) {
                insertValue(field.element, value);
            }

        });

    }

    const insertValue = (input, value) => {

        input.focus();

        input.value = value;

        input.dispatchEvent(new Event("input", { bubbles: true }));
        input.dispatchEvent(new Event("change", { bubbles: true }));

    }

    const findBestMatch = (fieldKey, data) => {

        const fieldTokens = tokenize(fieldKey);

        let bestMatch = null;
        let bestScore = 0;

        Object.keys(data).forEach(key => {

            const entry = data[key];

            entry.aliases.forEach(alias => {

                const aliasTokens = tokenize(alias);

                const score = similarityScore(fieldTokens, aliasTokens);

                if (score > bestScore) {

                    bestScore = score;
                    bestMatch = entry;

                }

            });

        });

        if (bestScore >= 0.45) return bestMatch;

        return null;

    }

    const tokenize = (text) => {

        return text
            .toLowerCase()
            .replace(/[^a-z0-9 ]/g, " ")
            .split(/\s+/)
            .filter(Boolean);

    }

    const similarityScore = (a, b) => {

        if (!a.length || !b.length) return 0;

        let matches = 0;

        a.forEach(token => {

            if (b.includes(token)) {
                matches += 2;
            } else {

                b.forEach(tokenB => {
                    if (tokenB.includes(token) || token.includes(tokenB)) {
                        matches += 1;
                    }
                });

            }

        });

        return matches / (a.length + b.length);
    }

    return {
        autofill
    };

})();