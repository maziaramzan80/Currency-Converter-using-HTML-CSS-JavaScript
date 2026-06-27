const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const apiKey = "205d6692fefe86672890e28d";
const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const msg = document.querySelector(".msg")

for (let select of dropdowns)
{
    for (currCode in countryList)
    {
        let newOption = document.createElement("option");
        newOption.innerText = currCode;
        newOption.value = currCode;
        if(select.name==="From" && currCode==="USD")
        {
            newOption.selected = "selected"
        }
        if(select.name==="To" && currCode==="PKR")
        {
            newOption.selected = "selected"
        }
        select.append(newOption);
    }

    select.addEventListener("change", (evt)=>
    {
        updateFlag(evt.target);
    })
}

const updateExchangeRate = async () =>
{
    let amount = document.querySelector(".amount input");
    let amtVal = amount.value;
    if (amtVal === "" || amtVal < 1)
    {
        amtVal = 1;
        amount.value = "1";
    }
    // console.log(fromCurr.value, toCurr.value)
    const URL = `https://v6.exchangerate-api.com/v6/${apiKey}/latest/${fromCurr.value}`;
    const response = await fetch(URL);
    const data = await response.json();
    let rate = data.conversion_rates[toCurr.value];
    let finalAmount = amtVal*rate;
    msg.innerText = `${amtVal} ${fromCurr.value}  = ${finalAmount} ${toCurr.value};`
}

const updateFlag = (element) =>      
    //here element is the entire <select> HTML element       
    {
       let currCode = element.value;
       let countryCode = countryList[currCode];
       let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
       let img = element.parentElement.querySelector("img")
       img.src = newSrc;
    } 

btn.addEventListener("click", (evt) =>
{
    evt.preventDefault();
    updateExchangeRate();
})

window.addEventListener("load", ()=>
{
    updateExchangeRate();
})
