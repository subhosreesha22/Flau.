function startLoader() {
    const counterElement = document.querySelector(".counter");
    let currentValue = 0;

    function updateCounter() {

        // Increase the counter by 2–6 each time
        currentValue += Math.floor(Math.random() * 5) + 2;

        if (currentValue >= 100) {
            currentValue = 100;
            counterElement.textContent = currentValue;

            // Wait a little before starting the animation
            setTimeout(() => {

                // Counter goes up and fades out
                gsap.to(".counter", {
                    y: -120,
                    opacity: 0,
                    duration: 1.5,
                    ease: "power4.inOut"
                });

                // Bars slide away
                gsap.to(".bar", {
                    height: 0,
                    duration: 1.5,
                    stagger: {
                        amount: 0.5
                    },
                    ease: "power4.inOut"
                });

                // Hero content comes in
                gsap.from(".hero", {
                    y: 400,
                    duration: 2,
                    delay: 0.4,
                    ease: "power4.inOut"
                });

            }, 250);

            return;
        }

        counterElement.textContent = currentValue;

        // Random delay (30–70ms)
        let delay = Math.floor(Math.random() * 40) + 30;
        setTimeout(updateCounter, delay);
    }

    updateCounter();
}

startLoader();