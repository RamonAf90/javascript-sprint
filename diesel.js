function calculateFines(arr) {

    let finedCars = [];
    let totalFines = 0;

    let allcars = JSON.parse(arr);

    for (let car of allcars) {
        const [make, model, reg, year, fuel] = car;
        let fine = 0;

        if (year < 2000) {
            fine = 20;
        } else if (fuel.toLowerCase() === "diesel" && year < 2015) {
            fine = 10;
        }

        if (fine > 0) {
            finedCars.push({ reg, year, fuel, fine });
            totalFines += fine;
        }
    }
    return JSON.stringify({ totalFines, cars: finedCars });
}
