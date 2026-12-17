export interface Flight {
  id: string;
  flightNumber: string;
  airline: string;
  origin: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
  status: FlightStatus;
  totalSeats: number;
  bookedSeats: number;
}

export enum FlightStatus {
  SCHEDULED = "Scheduled",
  DELAYED = "Delayed",
  CANCELLED = "Cancelled",
  LANDED = "Landed",
}

export interface FlightFormData {
  flightNumber: string;
  airline: string;
  origin: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
  status: FlightStatus;
  firstSeats?: string;
  businessSeats?: string;
  economySeats?: string;
}
