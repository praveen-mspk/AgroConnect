import { BrowserRouter, Routes, Route } from "react-router-dom";

import ProtectedRoute from "./routes/ProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

import FarmerDashboard from "./pages/FarmerDashboard";
import OwnerDashboard from "./pages/OwnerDashboard";

import SearchMachines from "./pages/SearchMachines";
import MachineDetails from "./pages/MachineDetails";
import MyBookings from "./pages/MyBookings";
import Payment from "./pages/Payment";
import Gateway from "./pages/Gateway";
import PaymentSuccess from "./pages/PaymentSuccess";
import PaymentCancel from "./pages/PaymentCancel";

import AddMachine from "./pages/AddMachine";
import MyMachines from "./pages/MyMachines";
import BookingRequests from "./pages/BookingRequests";
import OwnerExtensionRequests from "./pages/OwnerExtensionRequests";
import FarmerMachineRequests from "./pages/FarmerMachineRequests";
import OwnerMachineRequests from "./pages/OwnerMachineRequests";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/farmer"
          element={
            <ProtectedRoute role="FARMER">
              <FarmerDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/owner"
          element={
            <ProtectedRoute role="OWNER">
              <OwnerDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/search"
          element={
            <ProtectedRoute role="FARMER">
              <SearchMachines />
            </ProtectedRoute>
          }
        />

        <Route
          path="/machine/:id"
          element={
            <ProtectedRoute role="FARMER">
              <MachineDetails />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-bookings"
          element={
            <ProtectedRoute role="FARMER">
              <MyBookings />
            </ProtectedRoute>
          }
        />

        <Route
          path="/payment/:id"
          element={
            <ProtectedRoute role="FARMER">
              <Payment />
            </ProtectedRoute>
          }
        />

        <Route
          path="/gateway/:paymentId"
          element={
            <ProtectedRoute role="FARMER">
              <Gateway />
            </ProtectedRoute>
          }
        />

        <Route
          path="/payment-success"
          element={
            <ProtectedRoute role="FARMER">
              <PaymentSuccess />
            </ProtectedRoute>
          }
        />

        <Route
          path="/payment-cancel"
          element={
            <ProtectedRoute role="FARMER">
              <PaymentCancel />
            </ProtectedRoute>
          }
        />

        <Route
          path="/add-machine"
          element={
            <ProtectedRoute role="OWNER">
              <AddMachine />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-machines"
          element={
            <ProtectedRoute role="OWNER">
              <MyMachines />
            </ProtectedRoute>
          }
        />

        <Route
          path="/booking-requests"
          element={
            <ProtectedRoute role="OWNER">
              <BookingRequests />
            </ProtectedRoute>
          }
        />

        <Route
          path="/extension-requests"
          element={
            <ProtectedRoute role="OWNER">
              <OwnerExtensionRequests />
            </ProtectedRoute>
          }
        />

        <Route
          path="/machine-requests"
          element={
            <ProtectedRoute role="FARMER">
              <FarmerMachineRequests />
            </ProtectedRoute>
          }
        />

        <Route
          path="/owner-machine-requests"
          element={
            <ProtectedRoute role="OWNER">
              <OwnerMachineRequests />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Home />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;