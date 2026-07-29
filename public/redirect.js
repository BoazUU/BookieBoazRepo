const username = new URLSearchParams(window.location.search).get("username");

function goTo(page) {
    const username = new URLSearchParams(window.location.search).get("username");
    window.location.href = `${page}?username=${encodeURIComponent(username)}`;
}