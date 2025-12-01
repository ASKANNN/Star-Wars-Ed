import {base_url, period_month} from "../utils/constants.js";
import {useEffect, useState} from "react";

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
                const heroData = {
                    payload: data,
                    timestamp: Date.now()
                };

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
                {Object.keys(person).map(key => (
                    <p key={key}>
                        <span className="font-bold capitalize">{key.replace('_', ' ')}:</span>{" "}
                        <span className="font-normal">{person[key]}</span>
                    </p>
                ))}
            </div>
        </div>
    );
};


export default AboutMe;
