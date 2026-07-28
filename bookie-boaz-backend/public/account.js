async function loadAccount() {

    const username = new URLSearchParams(window.location.search).get("username");

    try {

        const response = await fetch("/api/user/", {
            headers: {
                "username": username
            }
        });

        const data = await response.json();

        // Account gegevens invullen
        document.getElementById("playerName").textContent = data.name;
        document.getElementById("points").textContent = data.points;


        // Bets invullen
        const container = document.getElementById("myBets");

        container.innerHTML = "";


        if (data.bets.length === 0) {
            container.textContent = "Je hebt nog geen bets geplaatst";
            return;
        }


        data.bets.forEach(bet => {

            const div = document.createElement("div");

            div.className = "bet";

            div.innerHTML = `
                <strong>${bet.event_name}</strong>
                <p>${bet.option_description}</p>
                <p>Inzet: ${bet.stake}</p>
                <p>Odds: ${bet.odds}</p>
                <p>Status: ${bet.status}</p>
                <p>Uitbetaling: ${bet.payout}</p>
            `;

            container.appendChild(div);

        });


    } catch(error) {

        console.error("Fout bij ophalen account:", error);

    }
}


loadAccount();