let myLeads = []
const inputBtn = document.getElementById("input-btn")
const inputEl = document.getElementById("input-el")
const ulEl = document.getElementById("ul-el")
const delteBtn = document.getElementById("delete-btn")
const leadsFromLocalStorage = JSON.parse(localStorage.getItem("myLeads")) 
const tabBtn = document.getElementById("tab-btn")


if (leadsFromLocalStorage) {
    myLeads = leadsFromLocalStorage
    render(myLeads)
}


tabBtn.addEventListener("click", function(){
    // chrome.tabs.query({active: true, currentWindow: true}, function(tabs){})


//  hey chrome, I want to grab a hold of your tabs or more specifically, I want to query you for some of the tabs.
//  we'll specify that inside of the query using an object 
    chrome.tabs.query({active: true,currentWindow: true}, function(tabs){
        // this function will triggered when Chrome has foumd the tab we want that is active tab of current window
        
        myLeads.push(tabs[0].url)
        localStorage.setItem("myLead", JSON.stringify(myLeads))
        render(myLeads)
    })
})




function render(leads) {
    let listItems = ""
    for (let i = 0; i < leads.length; i++) {
        listItems += `
            <li>
                <a target='_blank' href='${leads[i]}'>
                    ${leads[i]}
                </a>
            </li>
            `
    }
    ulEl.innerHTML = listItems 
}


delteBtn.addEventListener("dblclick", function(){
    localStorage.clear()
    myLeads = []
    render(myLeads)
})


inputBtn.addEventListener("click", function () {
    myLeads.push(inputEl.value)
    inputEl.value = ""
    localStorage.setItem("myLeads",  JSON.stringify(myLeads))
    render(myLeads)
})

