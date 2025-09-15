import React from "react";

const Footer: React.FC = () => (
    <footer style={{
        width: "100%",
        padding: "1rem 0",
        background: "#222",
        color: "#fff",
        textAlign: "center",
    }}>
        <div>
            &copy; {new Date().getFullYear()} NextJS101. All rights reserved.
        </div>
        <div style={{ marginTop: "0.5rem", fontSize: "0.9rem" }}>
            <a href="/privacy" style={{ color: "#fff", textDecoration: "underline", marginRight: "1rem" }}>Privacy Policy</a>
            <a href="/terms" style={{ color: "#fff", textDecoration: "underline" }}>Terms of Service</a>
        </div>
    </footer>
);

export default Footer;