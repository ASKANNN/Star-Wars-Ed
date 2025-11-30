import { base_url, period_month, heroFields } from "../utils/constants.js";
import { useEffect, useState } from "react";

const AboutMe = () => {
    const [hero, setHero] = useState(() => {
        const saved = localStorage.getItem("hero");
        return saved ? JSON.parse(saved) : null;
    });

    useEffect(() => {
        if (hero && (Date.now() - hero.timestamp < period_month)) return;

        fetch(`${base_url}/people/1/`)
            .then(res => res.json())
            .then(data => {
                const info = {
                    name: data.name,
                    gender: data.gender,
                    birth_year: data.birth_year,
                    height: data.height,
                    mass: data.mass,
                    hair_color: data.hair_color,
                    skin_color: data.skin_color,
                    eye_color: data.eye_color
                };

                const heroData = { payload: info, timestamp: Date.now() };
                setHero(heroData);
                localStorage.setItem("hero", JSON.stringify(heroData));
            })
            .catch(() => setHero(null));
    }, []);

    if (!hero) {
        return (
            <div className="min-h-screen p-10">
                <p className="text-4xl">Loading...</p>
            </div>
        );
    }

    const person = hero.payload;

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-10">
            <div className="text-7xl font-semibold mb-6 text-center">
                About Me:
            </div>

            <div className="text-5xl space-y-3 text-center">
                {heroFields.map(field => (
                    <p key={field.key}>
                        <span className="font-bold capitalize">{field.label}:</span>{" "}
                        <span className="font-normal">{person[field.key]}</span>
                    </p>
                ))}
            </div>
        </div>
    );
};

export default AboutMe;
