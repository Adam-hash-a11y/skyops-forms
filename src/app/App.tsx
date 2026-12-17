import { Routes, Route } from "react-router-dom";
import { NotFound } from "../components/notFound/NotFound";
import { RootLayout } from "../components/rootLayout/RootLayout";
import { ProtectedRoute } from "../components/protectedRoute/ProtectedRoute";
import { WelcomePage } from "../components/welcomePage/WelcomePage";
import { LoginPage } from "../components/loginPage/LoginPage";
import { RegisterPage } from "../components/registerPage/RegisterPage";
import { FlightsList } from "../components/flighList/FlightList";
import { PassengerList } from "../components/passengerList/PassengerList";
import { GlobalStyle } from "./GlobalStyle";
import { TicketList } from "../components/ticketList/TicketList";
import { FlightDetailsPage } from "../components/flightDetailsPage/FlightDetailsPage";
import { PassengerDetailsPage } from "../components/passengerDetailsPage/PassengerDetailsPage";
import { StyledToastContainer } from "../components/shared/styledToastContainer/StyledToastContainer";

export const App = () => {
  return (
    <>
      <StyledToastContainer position="top-right" autoClose={3200} />
      <GlobalStyle />
      <Routes>
        <Route path="/" element={<WelcomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route element={<ProtectedRoute />}>
          <Route element={<RootLayout />}>
            <Route path="flights" element={<FlightsList />} />
            <Route
              path="flights/:flightNumber"
              element={<FlightDetailsPage />}
            />
            <Route path="passengers" element={<PassengerList />} />
            <Route
              path="passengers/:passportNumber"
              element={<PassengerDetailsPage />}
            />
            <Route path="tickets" element={<TicketList />} />
          </Route>
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
};
