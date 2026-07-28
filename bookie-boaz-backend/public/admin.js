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


        options.forEach(option => {


            const div = document.createElement("div");

            div.className = "bet";


            div.innerHTML = `

                <strong>${option.event_name}</strong>

                <p>${option.description}</p>

                <p>Odds: ${option.odds}</p>

                <p>Status: ${option.status}</p>


                ${
                    option.status === "open"

                    ?

                    `
                    <button onclick="approveOption(${option.id})">
                        Uitgekomen
                    </button>


                    <button class="lost-button"
                        onclick="rejectOption(${option.id})">
                        Niet uitgekomen
                    </button>
                    `

                    :

                    ""

                }

            `;


            container.appendChild(div);


        });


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



loadOptions();