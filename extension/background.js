    
chrome.runtime.onMessage.addEventListener((message, sender, sendResponse) => {
    if(msg.type === "POST_PROFILE"){
        fetch("http://localhost:4000/api/v1/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(msg.payload)
    })
       .then(res => res.json())
       .then(() => console.log("Posted: ", data))
       .catch((err) => console.error(err))
    }
})   
    
    
    
    
    
