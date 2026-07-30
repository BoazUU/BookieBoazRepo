async function loadAccount() {

    const username = new URLSearchParams(window.location.search).get("username");

    try {

        const response = await fetch("/api/user/", {
            headers: {
                "username": username
            }
        });

        const data = await response.json();

        // Account gegevens invullen (in de header, linksboven)
        document.getElementById("headerPlayerName").textContent = data.name;
        document.getElementById("headerPlayerPoints").textContent = data.points;


        // Bets invullen
        const container = document.getElementById("myBets");

        container.innerHTML = "";


        if (data.bets.length === 0) {
            container.textContent = "Je hebt nog geen bets geplaatst";
            return;
        }


        // Bets sorteren: open, dan won, dan lost (onbekende status achteraan)
        const statusOrder = { open: 0, won: 1, lost: 2 };

        const sortedBets = [...data.bets].sort((a, b) => {

            const orderA = statusOrder[a.status] ?? 3;
            const orderB = statusOrder[b.status] ?? 3;

            return orderA - orderB;

        });


        sortedBets.forEach(bet => {

            const div = document.createElement("div");

            div.className = "bet";

            div.innerHTML = `
                <div class="bet-head">
                    <span class="bet-category">${bet.category}</span>
                    <span class="bet-status status-${bet.status}">${bet.status}</span>
                </div>
                <strong class="bet-event">${bet.event_name}</strong>
                <p class="bet-desc">${bet.option_description}</p>
                <div class="bet-stats">
                    <div class="bet-stat">
                        <span class="bet-stat-label">Inzet</span>
                        <span class="bet-stat-value">${bet.stake}</span>
                    </div>
                    <div class="bet-stat">
                        <span class="bet-stat-label">Odds</span>
                        <span class="bet-stat-value">${bet.odds}</span>
                    </div>
                    <div class="bet-stat">
                        <span class="bet-stat-label">Uitbetaling</span>
                        <span class="bet-stat-value status-${bet.status}">${bet.payout}</span>
                    </div>
                </div>
            `;

            container.appendChild(div);

        });


    } catch(error) {

        console.error("Fout bij ophalen account:", error);

    }
}


loadAccount();
