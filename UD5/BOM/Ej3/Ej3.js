const recordatorio = setInterval(() => {
    const conf = confirm("Recordatorio");
    if (!conf) {
        clearInterval(recordatorio);
    }
}, 5000)