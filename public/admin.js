let currentEventId = null;

async function loadEvents() {

    try {

        const response = await fetch("/events/withoptions");
        const events = await response.json();

        const container = document.getElementById("events");
        container.innerHTML = "";

        events.forEach(event => {

            const button = document.createElement("button");
            button.textContent = event.name;

            button.onclick = () => {

                document.querySelectorAll("#events button.active")
                    .forEach(b => b.classList.remove("active"));

                button.classList.add("active");

                loadOptions(event.id);

            };

            container.appendChild(button);

        });

        if (events.length > 0) {
            container.querySelector("button").classList.add("active");
            loadOptions(events[0].id);
        }

    }
    catch (error) {

        console.error(
            "Fout bij laden events:",
            error
        );

    }

}


async function loadOptions(eventId) {

    currentEventId = eventId;

    try {

        const response = await fetch(`/options/${eventId}`);
        const options = await response.json();

        renderOptions(options);

    }
    catch (error) {

        console.error(
            "Fout bij laden opties:",
            error
        );

    }

}


function renderOptions(options) {

    const container = document.getElementById("options");
    container.innerHTML = "";

    if (options.length === 0) {

        container.textContent = "Geen opties gevonden";
        return;

    }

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

            const div = document.createElement("div");

            div.className = "bet";


            div.innerHTML = `

                <p class="bet-desc">${option.description}</p>

                <p class="bet-odds">Odds: ${option.odds}</p>

                <p class="bet-status status-${option.status}">Status: ${option.status}</p>


                ${
                    option.status === "open"

                    ?

                    `
                    <div class="bet-actions">
                        <button onclick="approveOption(${option.id})">
                            Uitgekomen
                        </button>


                        <button class="lost-button"
                            onclick="rejectOption(${option.id})">
                            Niet uitgekomen
                        </button>
                    </div>
                    `

                    :

                    ""

                }

            `;


            details.appendChild(div);


        });


        container.appendChild(details);

    }

}


async function approveOption(id) {


    await updateOption(id, "won");


}

async function rejectOption(id) {


    await updateOption(id, "lost");


}

async function updateOption(id, result) {


    try {


        await fetch("/api/admin/updateoption/" + id, {

            method:"PUT",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({

                result: result

            })

        });


        if (currentEventId !== null) {
            loadOptions(currentEventId);
        }

    }
    catch(error) {

        console.error(
            "Fout bij aanpassen option:",
            error
        );

    }


}


loadEvents();
