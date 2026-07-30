async function loadEvents(){

    const response = await fetch("/events/withoptions");

    const events = await response.json();


    const container = document.getElementById("events");

    container.innerHTML="";


    events.forEach(event=>{


        const button=document.createElement("button");

        button.textContent=event.name;


        button.onclick=()=>{

            document.querySelectorAll("#events button.active")
                .forEach(b => b.classList.remove("active"));

            button.classList.add("active");

            loadOptions(event.id);

        };


        container.appendChild(button);


    });

}


async function loadOptions(eventId) {

    const response = await fetch(`/options/open/${eventId}`);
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
                option.odds,
                button
            );

            details.appendChild(button);

        });

        container.appendChild(details);

    }

}


let selectedOption = null;
function selectOption(id, description, odds, buttonEl){

    selectedOption = id;

    document.getElementById("selected").innerHTML =
        `
        ${description}<br>
        Odds: ${odds}
        `;

    document.querySelectorAll("#options button.selected")
        .forEach(b => b.classList.remove("selected"));

    if (buttonEl) {
        buttonEl.classList.add("selected");
    }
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

    document.getElementById("playerName").textContent = player.name;
    document.getElementById("playerPoints").textContent =player.points;
}

function showNotification(message, success = true) {

    const notification = document.getElementById("notification");

    notification.textContent = message;

    notification.className = success ? "success" : "error";

    notification.style.display = "block";


    setTimeout(() => {

        notification.style.display = "none";

    }, 3000);

}


async function placeBet(){

    const button = document.getElementById("placeBetButton");

    button.disabled = true;


    const username = new URLSearchParams(window.location.search)
        .get("username");


    const stake = document.getElementById("stake").value;


    try {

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

    } finally {

        startBetCooldown(button, 3);
    }
}

function startBetCooldown(button, seconds) {

    const originalText = button.dataset.originalText || button.textContent;

    button.dataset.originalText = originalText;


    let remaining = seconds;

    button.textContent = `Even geduld (${remaining}s)`;


    const interval = setInterval(() => {

        remaining--;

        if (remaining <= 0) {

            clearInterval(interval);

            button.disabled = false;
            button.textContent = originalText;
            location.reload();

        } else {

            button.textContent = `Even geduld (${remaining}s)`;

        }

    }, 1000);
}

loadPlayer();
loadEvents();
loadOptions(1);
