const countryList = document.getElementById("country-List");
const info = document.getElementById("info");
const countryName = document.getElementById("countryName");
const capital = document.getElementById("capital");
const population = document.getElementById("population");
const region = document.getElementById("region");
const flagImg = document.getElementById("flagImg");

let countrysData = [];

async function lodeCountry (){
    const response = await fetch("https://restcountries.com/v3.1/all?fields=name,capital,flags,region,population,cca2")
    const country = await response.json()
    countrysData = country
    countrysData.forEach(contry => {  
        const option = document.createElement("option")
        option.value = contry.cca2
        option.innerText = contry.name.common
        
        
        countryList.append(option);
    });

    countryList.addEventListener("change" , ()=>{
        const countryCode = countryList.value
        const country = countrysData.find(c=> c.cca2 == countryCode)
        if(country){
            info.classList.remove("hidden")
            countryName.textContent = country.name.common
            capital.textContent = country.capital[0]
            population.textContent = country.population
            region.textContent = country.region
            flagImg.src = country.flags.png
            flagImg.alt = country.name.common


        }else{
            info.classList.add("hidden")
        }
        
    } )

    
 
}
 lodeCountry()