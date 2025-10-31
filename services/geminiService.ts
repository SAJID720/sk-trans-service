import { GoogleGenAI, Type } from "@google/genai";
import { Trip, TransportType } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const getPromptDetails = (type: TransportType) => {
    switch (type) {
        case TransportType.TRAIN:
            return {
                vehicle: 'train',
                operators: "'Indian Railways', 'MetroLinx', 'Konkan Railway'",
                vehicleNumberField: 'trainNumber',
                vehicleNumberDescription: "The train number, e.g., 'TR-456'",
                seatCount: "between 72 and 100",
            };
        case TransportType.SHIP:
            return {
                vehicle: 'ship/ferry',
                operators: "'Oceanic Voyages', 'Sea Sprinter', 'Neptune's Chariot'",
                vehicleNumberField: 'vesselName',
                vehicleNumberDescription: "The vessel's name, e.g., 'The Sea Serpent'",
                seatCount: "between 100 and 200",
            };
        case TransportType.AIR:
            return {
                vehicle: 'flight',
                operators: "'Sky High Airlines', 'AeroWing', 'CloudNine Charters'",
                vehicleNumberField: 'flightNumber',
                vehicleNumberDescription: "The flight number, e.g., 'AW-789'",
                seatCount: "between 150 and 250",
            };
        case TransportType.METRO:
            return {
                vehicle: 'metro',
                operators: "'Delhi Metro', 'Namma Metro', 'Mumbai Metro'",
                vehicleNumberField: 'trainId',
                vehicleNumberDescription: "The metro train ID, e.g., 'BL-123'",
                seatCount: "between 40 and 60",
            };
        case TransportType.MONORAIL:
            return {
                vehicle: 'monorail',
                operators: "'Mumbai Monorail', 'Chennai Monorail'",
                vehicleNumberField: 'rakeNumber',
                vehicleNumberDescription: "The monorail rake number, e.g., 'MMR-04'",
                seatCount: "between 30 and 50",
            };
        case TransportType.GOVT_TRANSPORT:
             return {
                vehicle: 'government bus',
                operators: "'State Road Transport Corporation', 'City Municipal Transport', 'JNNURM Services'",
                vehicleNumberField: 'serviceNumber',
                vehicleNumberDescription: "The official service number, e.g., 'DL01-G-1234'",
                seatCount: "between 45 and 70",
            };
        case TransportType.CAB:
            return {
                vehicle: 'cab/taxi',
                operators: "'Bharat Taxi', 'Savaari', 'Gozo Cabs', 'Meru Cabs'",
                vehicleNumberField: 'vehicleRegNumber',
                vehicleNumberDescription: "The vehicle registration number, e.g., 'MH12 AB1234'",
                seatCount: "between 1 and 4",
            };
        case TransportType.BUS:
        default:
            return {
                vehicle: 'bus',
                operators: "'Cosmic Cruisers', 'Velocity Voyages', 'S K Transport'",
                vehicleNumberField: 'busNumber',
                vehicleNumberDescription: "The bus number, e.g., 'VC-101'",
                seatCount: "between 40 and 60",
            };
    }
};

export const findTrips = async (from: string, to: string, date: string, type: TransportType): Promise<Trip[]> => {
    const { vehicle, operators, vehicleNumberField, vehicleNumberDescription, seatCount } = getPromptDetails(type);

    const tripProperties: any = {
        id: { type: Type.STRING, description: `A unique identifier for the ${vehicle}` },
        type: { type: Type.STRING, description: "The type of transport", enum: [type] },
        operator: { type: Type.STRING, description: `Name of the ${vehicle} operator` },
        date: { type: Type.STRING, description: "Date of the trip in YYYY-MM-DD format" },
        departureTime: { type: Type.STRING, description: "Departure time in HH:MM AM/PM" },
        arrivalTime: { type: Type.STRING, description: "Arrival time in HH:MM AM/PM" },
        duration: { type: Type.STRING, description: "Total travel duration" },
        price: { type: Type.NUMBER, description: "Price per seat in INR, between 1000 and 8000" },
        totalSeats: { type: Type.INTEGER, description: `Total seats, ${seatCount}` },
        vehicleNumber: { type: Type.STRING, description: vehicleNumberDescription },
        amenities: {
            type: Type.ARRAY,
            description: "List of amenities available.",
            items: { type: Type.STRING }
        },
        boardingPoints: {
            type: Type.ARRAY,
            description: "List of boarding points.",
            items: { type: Type.STRING }
        },
        droppingPoints: {
            type: Type.ARRAY,
            description: "List of dropping points.",
            items: { type: Type.STRING }
        },
    };
    
    let requiredFields = ["id", "type", "operator", "date", "departureTime", "arrivalTime", "duration", "price", "totalSeats", "vehicleNumber", "amenities", "boardingPoints", "droppingPoints"];

    if (type === TransportType.CAB) {
        tripProperties.driverName = { type: Type.STRING, description: "The driver's full name" };
        tripProperties.driverContact = { type: Type.STRING, description: "The driver's 10-digit contact number" };
        requiredFields.push("driverName", "driverContact");
    }

    const tripSchema = {
        type: Type.ARRAY,
        items: {
            type: Type.OBJECT,
            properties: tripProperties,
            required: requiredFields,
        },
    };

    let prompt = `
    You are a travel booking system API.
    Generate a list of 15 fictional ${vehicle} routes from ${from} to ${to}. The routes should be for destinations within India.
    The trips should be for the 5-day period centered around the date ${date}.
    Distribute the trips across these 5 days. Each trip must have a specific date property in 'YYYY-MM-DD' format.
    The type of transport must be '${type}'.
    For each ${vehicle}, provide all the required details.
    Departure times should be varied.
    ${vehicle.charAt(0).toUpperCase() + vehicle.slice(1)} operators should have creative names like ${operators}, etc.
    Include a list of 3-5 relevant amenities for each trip (e.g., for a bus: 'Wi-Fi', 'AC', 'Charging Port', 'Snacks', 'Blanket'; for a flight: 'In-flight Entertainment', 'Meals Included', 'Extra Legroom').
    Also include 2-3 sample boarding points and 2-3 sample dropping points for each trip.
  `;
  
  if (type === TransportType.CAB) {
      prompt += `\nFor each cab, also provide a fictional 'driverName' and 'driverContact'.`
  }


    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: tripSchema,
            },
        });

        const jsonText = response.text.trim();
        const tripData = JSON.parse(jsonText);

        if (!Array.isArray(tripData)) {
            throw new Error("Gemini API did not return a valid array.");
        }

        return tripData as Trip[];
    } catch (error) {
        console.error("Error fetching trip data from Gemini API:", error);
        throw new Error(`Failed to generate ${vehicle} routes.`);
    }
};