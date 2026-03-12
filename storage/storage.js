window.FillMateStorage = ( () => {
    const STORAGE_KEY = "autofill_data"; 

    const getData = async () => {
        return new Promise( (resolve) => {
            chrome.storage.local.get([STORAGE_KEY], (result) => {
                resolve(result[STORAGE_KEY] || {});
            });
        });
    }

    const saveData = async (data) => {

        return new Promise((resolve) => {

            chrome.storage.local.set({
                [STORAGE_KEY]: data
            }, resolve);

        });

    }

    const addValue = async (key, value) => {

        const data = await getData();

        if (!data[key]) {

            data[key] = {
                aliases: [key],
                values: []
            };

        }

        if (!data[key].values.includes(value)) {
            data[key].values.push(value);
        }

        await saveData(data);

    }

    const addAlias = async (key, alias) => {

        const data = await getData();

        if (!data[key]) return;

        if (!data[key].aliases.includes(alias)) {
            data[key].aliases.push(alias);
        }

        await saveData(data);

    }

    return {
        getData,
        saveData,
        addValue,
        addAlias
    };

})(); 