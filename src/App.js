import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home.js";
import Aurora from "./pages/Aurora.js";
import Nora from "./pages/Nora.js";

export default function App() {
  return React.createElement(
    BrowserRouter,
    null,
    React.createElement(
      "div",
      { className: "container" },

      // NAV (isti izgled, ali Link komponente da rade rute)
      React.createElement(
        "nav",
        null,
        React.createElement(
          "div",
          { className: "navigation" },
          React.createElement(
            "ul",
            null,
            React.createElement("li", null, React.createElement(Link, { to: "/" }, "Apartmani Aurora & Nora")),
            React.createElement("li", null, React.createElement(Link, { to: "/aurora" }, "Apartman Aurora")),
            React.createElement("li", null, React.createElement(Link, { to: "/nora" }, "Apartman Nora"))
          )
        )
      ),

      // CONTENT
      React.createElement(
        "div",
        { className: "content" },
        React.createElement(
          Routes,
          null,
          React.createElement(Route, { path: "/", element: React.createElement(Home) }),
          React.createElement(Route, { path: "/aurora", element: React.createElement(Aurora) }),
          React.createElement(Route, { path: "/nora", element: React.createElement(Nora) })
        )
      ),

      // FOOTER
      React.createElement("footer", null, "© 2025 Apartmani Aurora & Nora")
    )
  );
}
