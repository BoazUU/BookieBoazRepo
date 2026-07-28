async function loadEvents(){

    const response = await fetch("/events");

    const events = await response.json();


    const container = document.getElementById("events");

    container.innerHTML="";


    events.forEach(event=>{


        const button=document.createElement("button");

        button.textContent=event.name;


        button.onclick=()=>loadOptions(event.id);


        container.appendChild(button);


    });

}


async function loadOptions(){

    const response = await fetch("/options");

    const options = await response.json();


    document.getElementById("options").innerHTML =
        options.map(option =>
            `
            <div class="option">

                <span>
                    ${option.event}<br>
                    ${option.description}
                </span>

                <span 
                    class="odds"
                    onclick="selectOption(${option.id}, '${option.description}', ${option.odds})">
                    ${option.odds}
                </span>

            </div>
            `
        ).join("");

}



let selectedOption = null;


function selectOption(id, description, odds){

    selectedOption = id;

    document.getElementById("selected").innerHTML =
        `
        ${description}<br>
        Odds: ${odds}
        `;
}



async function placeBet(){

    const username = new URLSearchParams(window.location.search)
        .get("username");


    const stake = document.getElementById("stake").value;


    const response = await fetch("/bets", {

        method: "POST",

        headers: {
            "Content-Type": "application/json",
            "username": username
        },

        body: JSON.stringify({

            option_id: selectedOption,
            stake: stake,
        })

    });


    const result = await response.json();

    console.log(result);

}

loadEvents();
loadOptions();