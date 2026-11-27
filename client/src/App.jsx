import { Routes, Route } from "react-router-dom";

import Layout from "./components/Layout.jsx";

import Dashboard from "./pages/Dashboard.jsx";
import EmailGenerator from "./pages/EmailGenerator.jsx";
import ContentGenerator from "./pages/ContentGenerator.jsx";
import Chatbot from "./pages/Chatbot.jsx";
import History from "./pages/History.jsx";

export default function App() {
  return (
    <Routes>

      <Route element={<Layout />}>

        <Route
          path="/"
          element={<Dashboard />}
        />

        <Route
          path="/email"
          element={<EmailGenerator />}
        />

        <Route
          path="/content"
          element={<ContentGenerator />}
        />

        <Route
          path="/chat"
          element={<Chatbot />}
        />

        <Route
          path="/history"
          element={<History />}
        />

      </Route>

    </Routes>
  );
}
