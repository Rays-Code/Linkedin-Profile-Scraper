
setTimeout(() => {
    const name = document.querySelector(".pv-text-details__left-panel h1")?.innerText || "";
    const url = window.location.href;
    const about = document.querySelector(".pv-about-section")?.innerText || "";
    const bio = document.querySelector(".text-body-medium")?.innerText || "";
    const location = document.querySelector(".text-body-small.inline.t-black--light.break-words")?.innerText || "";
    const follower_count = parseInt(document.querySelector(".pvs-header__subtitle .t-black--light")?.innerText) || null;
    const connection_count = parseInt(document.querySelector(".t-black--light.t-normal")?.innerText) || null;
    const headline = document.querySelector(".text-body-medium.break-words")?.innerText || "";

    const data = {
        name,
        url,
        about,
        bio,
        location,
        follower_count,
        connection_count,
        headline
    }

    chrome.runtime.sendMessage({
        type: "POST_PROFILE",
        payload: data
})
}, 10000)