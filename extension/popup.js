
document.querySelector("#start").addEventListener("click", () => {

    const Links = [
    "https://www.linkedin.com/in/satyanadella/",
    "https://www.linkedin.com/in/sundarpichai/",
    "https://www.linkedin.com/in/aravind-srinivas-16051987/"
    ]

    Links.forEach(url => {
        chrome.tabs.create({ url, active: true })
    });
});