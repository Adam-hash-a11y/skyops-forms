import type { FlightFormData, FlightStatus } from "../types/flightTypes";

interface FlightApi {
  _id: string;
  flightNumber: string;
  airline: string;
  route: { origin: string; destination: string };
  schedule: { departureTime: string; arrivalTime: string };
  status: string;
  totalSeats: number;
  bookedSeats: number;
}

export const mapFlightFromApi = (flight: FlightApi) => ({
  id: flight._id,
  flightNumber: flight.flightNumber,
  airline: flight.airline,
  origin: flight.route.origin,
  destination: flight.route.destination,
  departureTime: flight.schedule.departureTime,
  arrivalTime: flight.schedule.arrivalTime,
  status: (flight.status.charAt(0).toUpperCase() +
    flight.status.slice(1)) as FlightStatus,
  totalSeats: flight.totalSeats,
  bookedSeats: flight.bookedSeats,
});

export const mapFlightToApi = (data: FlightFormData) => ({
  flightNumber: data.flightNumber,
  airline: data.airline,
  route: {
    origin: data.origin,
    destination: data.destination,
  },
  schedule: {
    departureTime: data.departureTime,
    arrivalTime: data.arrivalTime,
  },
  status: data.status.toLowerCase(),
  firstSeats: Number(data.firstSeats),
  businessSeats: Number(data.businessSeats),
  economySeats: Number(data.economySeats),
});

export const mapFlightUpdateToApi = (data: FlightFormData) => ({
  airline: data.airline,
  route: {
    origin: data.origin,
    destination: data.destination,
  },
  schedule: {
    departureTime: data.departureTime,
    arrivalTime: data.arrivalTime,
  },
  status: data.status.toLowerCase(),
});
