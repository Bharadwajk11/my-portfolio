import React from "react";
import ScrollyCanvas from "../components/ScrollyCanvas";
import Overlay from "../components/Overlay";
import Projects from "../components/Projects";
import ProfileDetails from "../components/ProfileDetails";
import Footer from "../components/Footer";

export default function Home() {
    return (
        <main>
            {/* Scroll-linked image sequence + parallax text */}
            <div className="relative">
                <ScrollyCanvas />
                <Overlay />
            </div>

            {/* Profile Details & Skills */}
            <ProfileDetails />

            {/* Projects section — appears after scroll animation */}
            <Projects />

            {/* Footer */}
            <Footer />
        </main>
    );
}
