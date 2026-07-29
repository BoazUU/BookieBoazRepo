async function login() {

    const username = document.getElementById("username").value;

    if (username.length < 1 || username.length > 20) {
        alert("Gebruikersnaam moet tussen 1 en 20 tekens lang zijn");
        return;
    }

    if (username == "admin"){
        window.location.href = `/admin.html`;
        return;
    }

    const response = await fetch("/api/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username: username
        })
    });

    if (response.ok) {
        window.location.href = `/home?username=${encodeURIComponent(username)}`;
    } else {
        alert("Er ging iets fout");
    }
}