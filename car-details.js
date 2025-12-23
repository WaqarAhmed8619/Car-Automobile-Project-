// Sample car data to simulate fetching from a database
const cars = [
    {
        id: 1,
        name: 'Honda CR-V 2025',
        price: '$30,000',
        description: 'A reliable and fuel-efficient SUV with advanced safety features.',
        image: 'images/catalogue1.jpg',
        features: ['Automatic Transmission', 'Hybrid Engine', 'Leather Seats', 'Advanced Safety Package', 'Horse Power: 113hp', 'Seating Capacity: 5 persons', 'Top-Speed: 180','Boot-Space: 522L','Mileage: 10-12 KM/L','Torque: 189 Nm','Displacement: 1997 cc','Ground Clearance: 192mm']
    },
    {
        id: 2,
        name: 'Toyota Corolla 2025',
        price: '$25,000',
        description: 'A versatile Sedan with excellent off-road capabilities and modern technology.',
        image: 'images/catalogue2.jpg',
        features: ['All-Wheel Drive', 'Touchscreen Display', 'Sunroof', 'Adaptive Cruise Control', 'Horse Power: 113hp', 'Seating Capacity: 5 persons', 'Top-Speed: 180','Boot-Space: 522L','Mileage: 10-12 KM/L','Torque: 189 Nm','Displacement: 1997 cc','Ground Clearance: 192mm']
    },
    {
        id: 3,
        name: 'Audi A6 2025',
        price: '$50,000',
        description: 'A versatile SUV with excellent off-road capabilities and modern technology.',
        image: 'images/catalogue3.jpg',
        features: ['All-Wheel Drive', 'Touchscreen Display', 'Sunroof', 'Adaptive Cruise Control', 'Horse Power: 113hp', 'Seating Capacity: 5 persons', 'Top-Speed: 180','Boot-Space: 522L','Mileage: 10-12 KM/L','Torque: 189 Nm','Displacement: 1997 cc','Ground Clearance: 192mm']
    },
    {
        id: 4,
        name: 'Mercedes Benz E-Class ',
        price: '$70,000',
        description: 'A versatile Luxury Sedan with excellent off-road capabilities and modern technology.',
        image: 'images/catalogue4.jpg',
        features: ['All-Wheel Drive', 'Touchscreen Display', 'Sunroof', 'Adaptive Cruise Control', 'Horse Power: 113hp', 'Seating Capacity: 5 persons', 'Top-Speed: 180','Boot-Space: 522L','Mileage: 10-12 KM/L','Torque: 189 Nm','Displacement: 1997 cc','Ground Clearance: 192mm']
    },
    {
        id: 5,
        name: 'BMW 5 Series 2025',
        price: '$65,000',
        description: 'A versatile Sedan with excellent off-road capabilities and modern technology.',
        image: 'images/catalogue5.jpg',
        features: ['All-Wheel Drive', 'Touchscreen Display', 'Sunroof', 'Adaptive Cruise Control', 'Horse Power: 113hp', 'Seating Capacity: 5 persons', 'Top-Speed: 180','Boot-Space: 522L','Mileage: 10-12 KM/L','Torque: 189 Nm','Displacement: 1997 cc','Ground Clearance: 192mm']
    },
    {
        id: 6,
        name: 'Lexus 600 2025',
        price: '$400,000',
        description: 'A versatile SUV with excellent off-road capabilities and modern technology.',
        image: 'images/catalogue6.jpg',
        features: ['All-Wheel Drive', 'Touchscreen Display', 'Sunroof', 'Adaptive Cruise Control', 'Horse Power: 113hp', 'Seating Capacity: 5 persons', 'Top-Speed: 180','Boot-Space: 522L','Mileage: 10-12 KM/L','Torque: 189 Nm','Displacement: 1997 cc','Ground Clearance: 192mm']
    },
    {
        id: 7,
        name: 'Ford Mustang 2025',
        price: '$55,000',
        description: 'A versatile SUV with excellent off-road capabilities and modern technology.',
        image: 'images/catalogue7.jpg',
        features: ['All-Wheel Drive', 'Touchscreen Display', 'Sunroof', 'Adaptive Cruise Control', 'Horse Power: 113hp', 'Seating Capacity: 5 persons', 'Top-Speed: 180','Boot-Space: 522L','Mileage: 10-12 KM/L','Torque: 189 Nm','Displacement: 1997 cc','Ground Clearance: 192mm']
    },
    {
        id: 8,
        name: 'GMC dENALI 2025',
        price: '$80,000',
        description: 'A versatile 4/4 with excellent off-road capabilities and modern technology.',
        image: 'images/catalogue8.jpg',
        features: ['All-Wheel Drive', 'Touchscreen Display', 'Sunroof', 'Adaptive Cruise Control', 'Horse Power: 113hp', 'Seating Capacity: 5 persons', 'Top-Speed: 180','Boot-Space: 522L','Mileage: 10-12 KM/L','Torque: 189 Nm','Displacement: 1997 cc','Ground Clearance: 192mm']
    },
    {
        id: 9,
        name: 'Kia Sportage 2025',
        price: '$35,000',
        description: 'A versatile SUV with excellent off-road capabilities and modern technology.',
        image: 'images/catalogue9.jpg',
        features: ['All-Wheel Drive', 'Touchscreen Display', 'Sunroof', 'Adaptive Cruise Control', 'Horse Power: 113hp', 'Seating Capacity: 5 persons', 'Top-Speed: 180','Boot-Space: 522L','Mileage: 10-12 KM/L','Torque: 189 Nm','Displacement: 1997 cc','Ground Clearance: 192mm']
    },
    {
        id: 10,
        name: 'Suzuki Swift 2025',
        price: '$20,000',
        description: 'A versatile Hatchback with excellent off-road capabilities and modern technology.',
        image: 'images/catalogue10.jpg',
        features: ['All-Wheel Drive', 'Touchscreen Display', 'Sunroof', 'Adaptive Cruise Control', 'Horse Power: 113hp', 'Seating Capacity: 5 persons', 'Top-Speed: 180','Boot-Space: 522L','Mileage: 10-12 KM/L','Torque: 189 Nm','Displacement: 1997 cc','Ground Clearance: 192mm']
    },
    // Add more car data objects as needed
];

// Function to get car ID from the URL
function getCarIdFromUrl() {
    const params = new URLSearchParams(window.location.search);
    return params.get('id');
}

// Function to display car details on the page
function displayCarDetails(carId) {
    const car = cars.find(c => c.id === parseInt(carId));
    
    if (car) {
        const carInfoDiv = document.getElementById('car-info');
        carInfoDiv.innerHTML = `
            <h1>${car.name}</h1>
            <img src="${car.image}" alt="${car.name}">
            <p>Price: ${car.price}</p>
            <p>Description: ${car.description}</p>
            <h3>Features:</h3>
            <ul>
                ${car.features.map(feature => `<li>${feature}</li>`).join('')}
            </ul>
            <a href="catalogue.html" class="back-button">Back to Catalogue</a>
        `;
    } else {
        document.getElementById('car-info').innerHTML = '<p>Car not found.</p>';
    }
}

// Get car ID from URL and display the details
const carId = getCarIdFromUrl();
displayCarDetails(carId);
