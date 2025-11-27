function getLocalISOTime(twDate) {
    let d = new Date(twDate);
    // obtain local UTC offset and convert to msec
    let tzoffset = d.getTimezoneOffset() * 60000; //offset in milliseconds
    var localISOTime = new Date(twDate - tzoffset).toISOString().slice(0, -1);
    return localISOTime;
}

// --- Load saved values ---
window.onload = () => {
    // Load saved values if they exist
    if (localStorage.getItem("target")) document.getElementById("target").value = localStorage.getItem("target");

    if (localStorage.getItem("current")) document.getElementById("current").value = localStorage.getItem("current");

    // Set tomorrow as default if no saved date
    if (localStorage.getItem("deadline")) {
        document.getElementById("deadline").value = localStorage.getItem("deadline");
    } else {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        document.getElementById("deadline").value = getLocalISOTime(tomorrow).split("T")[0];
    }

    // show today's date
    const today = new Date()
    document.getElementById("today").innerText = `Today is ${getLocalISOTime(today).split("T")[0]}`
};

function calculate() {
    const target = Number(document.getElementById("target").value);
    const current = Number(document.getElementById("current").value);
    const deadline = document.getElementById("deadline").value;
    const startTomorrow = document.getElementById("fromTomorrow").checked;

    // --- Save automatically ---
    localStorage.setItem("target", target);
    localStorage.setItem("current", current);
    localStorage.setItem("deadline", deadline);

    if (!deadline) {
        document.getElementById("result").innerHTML = "Please enter a valid date.";
        return;
    }

    const today = new Date();
    const end = new Date(deadline);

    // Clear time for accurate day calculations
    today.setHours(0, 0, 0, 0);
    end.setHours(0, 0, 0, 0);

    let days = Math.ceil((end - today) / (1000 * 60 * 60 * 24));
    if (!startTomorrow) days += 1;

    if (days <= 0) {
        document.getElementById("result").innerHTML = "Deadline must be after today.";
        return;
    }

    const spendable = current - target;

    if (spendable < 0) {
        document.getElementById("result").innerHTML = `You are short by RM${Math.abs(spendable)} to reach your goal.`;
        return;
    }

    const perDay = (spendable / days).toFixed(2);

    document.getElementById("result").innerHTML = `You can spend <strong>RM${perDay}</strong> per day.`;
}
