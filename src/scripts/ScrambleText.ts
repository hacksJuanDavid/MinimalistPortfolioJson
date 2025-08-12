(() => {
    // ===== Configurable =====
    const DURATION_MS = 5000; // 5s de animación
    const CHARS =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

    // Element for animation
    const elementChar = document.querySelectorAll(".scamble-text");
    // If not existe elements return
    if (!elementChar) return;

    // Function for random char
    const rand = () => CHARS[Math.floor(Math.random() * CHARS.length)] || "";

    // 1) Save elementChar the text original and wrap for each character (exept spaces) in to <span>
    // 1.1) Iterate over each element and scramble its text
    elementChar.forEach((el) => {
        const original = el.textContent || "";
        // 1.2)  Wrap each char in to <span>
        const fragment = document.createDocumentFragment();
        // 1.3) Save the <span> in to array
        const spans = [] as HTMLSpanElement[];

        // Iterate the original text
        for (const char of original) {
            // If the char is a space
            if (/\s/.test(char)) {
                // Add the space to the fragment
                fragment.appendChild(document.createTextNode(char));
            } else {
                // Wrap the char in to <span>
                const segment = document.createElement("span");
                segment.textContent = char;  // initial value (overwritten during scramble)
                segment.dataset.orig = char; // we remember the original for the reveal
                fragment.appendChild(segment); // add the <span> to the fragment
                spans.push(segment); // add the <span> to the array
            }
        }

        // 1.4) Add the fragment to the element
        el.textContent = "";
        el.appendChild(fragment);

        // 2) Animation: the 0 -> 1, reveal to left to right
        const start = performance.now();

        // Function for animation frame
        function frame(now: number) {
            // 2.1) Calculate the time
            const time = Math.min(1, (now - start) / DURATION_MS);
            // 2.2) Calculate the reveal
            const revealCount = Math.floor(time * spans.length);

            // 2.3) Reveal the text
            for (let i = 0; i < revealCount; i++) {
                const segment = spans[i];
                if (segment.textContent !== segment.dataset.orig) segment.textContent = segment.dataset.orig ?? "";
            }

            // 2.4) Scramble the text to the right
            for (let i = revealCount; i < spans.length; i++) {
                spans[i].textContent = rand();
            }

            // 2.5) Continue the animation until the end
            if (time < 1) {
                requestAnimationFrame(frame);
            } else {
                // 3) Reset the text to the original
                for (const segment of spans) segment.textContent = segment.dataset.orig || segment.textContent;
            }
        }

        // 4) Start the animation
        requestAnimationFrame(frame);
    });
})();
