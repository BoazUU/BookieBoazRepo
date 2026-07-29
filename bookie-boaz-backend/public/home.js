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


async function loadOptions(eventId) {

    const response = await fetch(`/options/${eventId}`);
    const options = await response.json();

    renderOptions(options);

}

function renderOptions(options) {

    const container = document.getElementById("options");
    container.innerHTML = "";

    const categories = {};

    options.forEach(option => {

        if (!categories[option.category]) {
            categories[option.category] = [];
        }

        categories[option.category].push(option);

    });

    for (const category in categories) {

        const details = document.createElement("details");

        const summary = document.createElement("summary");
        summary.textContent = category;

        details.appendChild(summary);

        categories[category].forEach(option => {

            const button = document.createElement("button");

            button.textContent = `${option.description} (${option.odds})`;

            button.onclick = () => selectOption(
                option.id,
                option.description,
                option.odds
            );

            details.appendChild(button);

        });

        container.appendChild(details);

    }

}

function renderOptions(options) {

    const container = document.getElementById("options");
    container.innerHTML = "";

    const categories = {};

    options.forEach(option => {

        if (!categories[option.category]) {
            categories[option.category] = [];
        }

        categories[option.category].push(option);

    });

    for (const category in categories) {

        const details = document.createElement("details");

        const summary = document.createElement("summary");
        summary.textContent = category;

        details.appendChild(summary);

        categories[category].forEach(option => {

            const button = document.createElement("button");

            button.textContent = `${option.description} (${option.odds})`;

            button.onclick = () => selectOption(
                option.id,
                option.description,
                option.odds
            );

            details.appendChild(button);

        });

        container.appendChild(details);

    }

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

async function loadPlayer() {

    const params = new URLSearchParams(window.location.search);
    const username = params.get("username");


    const response = await fetch("/api/user", {
        headers: {
            username: username
        }
    });


    const player = await response.json();

    console.log(player);

    document.getElementById("playerName").textContent = player.name;
    document.getElementById("playerPoints").textContent =player.points;
}

function showNotification(message, success = true) {

    const notification = document.getElementById("notification");

    notification.textContent = message;

    notification.style.display = "block";

    if (success) {
        notification.style.backgroundColor = "#d4edda";
        notification.style.color = "#155724";
    } else {
        notification.style.backgroundColor = "#f8d7da";
        notification.style.color = "#721c24";
    }


    setTimeout(() => {

        notification.style.display = "none";

    }, 3000);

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

    if (response.ok) {
        
        showNotification("Bet geplaatst!");
    
    } else {

        showNotification("Er ging iets mis", false);

    }

    loadPlayer();

}

loadPlayer();
loadEvents();
loadOptions(1);