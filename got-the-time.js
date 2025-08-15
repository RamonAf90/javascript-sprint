function printPrettyDate(date) {
    const year = date.getFullYear();
    const month = date.getMonth();
    const day = date.getDate();
    const dayweek = date.getDay();
    let hours = date.getHours();
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();
    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

    let ampm = "";
    if (hours >= 12) {
        ampm = "PM";
        if (hours > 12) hours -= 12;
    } else {
        ampm = "AM";
        if (hours === 0) hours = 12;
    }
    const formattedDate = `Today is ${dayNames[dayweek]}, ${monthNames[month]} ${day}, ${year}, and the time is ${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')} ${ampm}.`;
    return console.log(formattedDate);
}
