async function loadOptions() {

    try {

        const response = await fetch("options/open");

        const options = await response.json();


        const container = document.getElementById("bets");

        container.innerHTML = "";


        if (options.length === 0) {

            container.textContent = "Geen opties gevonden";
            return;

        }


        const events = {};

        options.forEach(option => {

            if (!events[option.event_name]) {
                events[option.event_name] = [];
            }

            events[option.event_name].push(option);

        });


        for (const eventName in events) {

            const details = document.createElement("details");
            details.open = true;

            const summary = document.createElement("summary");
            summary.textContent = eventName;

            details.appendChild(summary);

            events[eventName].forEach(option => {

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
    catch(error) {

        console.error(
            "Fout bij laden opties:",
            error
        );

    }

}


loadOptions();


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


        loadOptions();

    }
    catch(error) {

        console.error(
            "Fout bij aanpassen option:",
            error
        );

    }


}
