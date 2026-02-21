import React from "react";
import ReactDom from "react-dom/client"
import App from "./App";
import "./global.css"
import AuthProvider from "./context/AuthContext";
import UseProvider from "./context/UseContext";
import AlbumProvider from "./context/AlbumContext";


ReactDom.createRoot(document.getElementById("root")).render(
<AuthProvider>
    <UseProvider>
        <AlbumProvider>
        <App/>
        </AlbumProvider>
    </UseProvider>
    </AuthProvider>)