    let countryInput = document.getElementById("country");
    let center = document.querySelector(".center");
    let second = document.querySelector(".second");

    function generate(key, value) {
      let keyDiv = document.createElement("div");
      keyDiv.innerHTML = `<strong>${key}:</strong>`;

      let valueDiv = document.createElement("div");
      if (key === "flags") {
        let img = document.createElement("img");
        img.src = value;
        img.style.width = "100px";
        valueDiv.appendChild(img);
      } else if (key === "googleMaps") {
        let a = document.createElement("a");
        a.innerHTML = "Google Map";
        a.href = value;
        a.target = "_blank";
        valueDiv.appendChild(a);
      } else if (Array.isArray(value)) {
        valueDiv.innerHTML = value.join(", ");
      } else {
        valueDiv.innerHTML = value;
      }

      let items = document.createElement("div");
      items.classList.add("items");
      items.appendChild(keyDiv);
      items.appendChild(valueDiv);
      second.appendChild(items);
    }

   async function getApiData() {
  
      let name = "bharat";
      if (countryInput.value.trim() !== "") {
        name = countryInput.value.trim();
        countryInput.value = "";
      }

  try {
      let response = fetch("https://restcountries.com/v3.1/name/" + name)
      .then(response => response.json())
        .then(data => {
          center.removeChild(second);
          second = document.createElement("div");
          second.classList.add("second");
          center.appendChild(second);

          data.forEach(country => {
            generate("name", country.name?.official || "N/A");
            generate("capital", country.capital?.[0] || "N/A");
            generate("flags", country.flags?.png || "");
            generate("area", country.area || "N/A");
            generate("population", country.population || "N/A");
            generate("region", country.region || "N/A");
            generate("subregion", country.subregion || "N/A");
            generate("continents", country.continents || []);
            generate("independent", country.independent ? "Yes" : "No");
            generate("landlocked", country.landlocked ? "Yes" : "No");
            generate("unMember", country.unMember ? "Yes" : "No");
            generate("timezones", country.timezones || []);
            generate("borders", country.borders || []);
            generate("googleMaps", country.maps?.googleMaps || "#");
            generate("currencies", Object.values(country.currencies || {})[0]?.name || "N/A");
            generate("languages", Object.values(country.languages || {}));
          })
         
        })
         .catch(error=>{
        alert(`Invalid Country Name`)

          })
    } catch (error) {

    }    
    } 
    getApiData()
  