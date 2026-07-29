async function loadLeaderboard() {

    const username = new URLSearchParams(window.location.search).get("username");

    try {

        const response = await fetch("/players");

        const players = await response.json();

        const sorted = [...players].sort((a, b) => b.points - a.points);

        const container = document.getElementById("leaderboard");

        container.innerHTML = "";

        if (sorted.length === 0) {
            container.textContent = "Geen spelers gevonden";
            return;
        }

        sorted.forEach((player, index) => {

            const row = document.createElement("div");

            row.className = "leaderboard-row" + (player.name === username ? " me" : "");

            row.innerHTML = `
                <span class="leaderboard-rank">#${index + 1}</span>
                <span class="leaderboard-name">${player.name}</span>
                <span class="leaderboard-points">${player.points} pt</span>
            `;

            container.appendChild(row);

        });

    } catch(error) {

        console.error("Fout bij ophalen leaderboard:", error);

    }

}


async function loadPlayer() {

    const username = new URLSearchParams(window.location.search).get("username");

    try {

        const response = await fetch("/api/user", {
            headers: {
                "username": username
            }
        });

        const player = await response.json();

        document.getElementById("headerPlayerName").textContent = player.name;
        document.getElementById("headerPlayerPoints").textContent = player.points;

    } catch(error) {

        console.error("Fout bij ophalen speler:", error);

    }

}


loadPlayer();
loadLeaderboard();
