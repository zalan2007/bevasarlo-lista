async function idezet() {
    try {
        const res = await fetch('https://api.kanye.rest');
        const data = await res.json();
        console.log(data.quote);
    } catch (err) {
        console.log(err);
    }
}
idezet();
