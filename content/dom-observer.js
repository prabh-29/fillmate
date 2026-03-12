window.FillMateDOMObserver = (() => {

    let observer = null; 

    const start = () => {
        observer = new MutationObserver( (mutations) => {

            mutations.forEach((mutation) => {

                mutation.addedNodes.forEach((node) => {

                    if(!(node instanceof HTMLElement)) return; 

                    if(node.matches && node.matches("input, textarea, select")){
                        console.log("New field detected:", node);
                    }

                    const inputs = node.querySelectorAll?.("input, textarea, select");

                    inputs?.forEach(input => {
                        console.log("Dynamic field detected:", input); 
                    });
                });
            })
        })

        observer.observe(document.body, {
            childList: true,
            subtree: true
        })
    }
    
    return {
        start
    };
})(); 