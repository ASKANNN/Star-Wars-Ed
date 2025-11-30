import { useEffect, useState } from "react";
import { base_url, period_month, contactFields } from "../utils/constants.js";
import FormField from "./ui/FormField";
import Button from "./ui/Button";

const Contact = () => {
    const [planets, setPlanets] = useState(() => {
        const stored = localStorage.getItem("planets");

        if (!stored) return ["wait..."];

        try {
            const parsed = JSON.parse(stored);
            if (
                parsed &&
                Array.isArray(parsed.payload) &&
                typeof parsed.time === "number" &&
                Date.now() - parsed.time < period_month
            ) {
                return parsed.payload;
            }
        } catch (err) {
            console.error("Error reading planets from localStorage:", err);
        }

        return ["wait..."];
    });

    const [formData, setFormData] = useState(
        contactFields.reduce((acc, field) => ({ ...acc, [field.name]: "" }), {})
    );

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        localStorage.setItem(
            "contactForm",
            JSON.stringify({ ...formData, time: Date.now() })
        );

        setFormData(contactFields.reduce((acc, field) => ({ ...acc, [field.name]: "" }), {}));
    };

    useEffect(() => {
        const fetchPlanets = async () => {
            try {
                const res = await fetch(`${base_url}/planets/`);
                const data = await res.json();
                const list = data.results ? data.results.map((p) => p.name) : [];
                setPlanets(list);
                localStorage.setItem(
                    "planets",
                    JSON.stringify({ payload: list, time: Date.now() })
                );
            } catch (err) {
                console.error("Error loading planets:", err);
                setPlanets(["Error loading planets"]);
            }
        };

        if (planets.length === 1 && planets[0] === "wait...") fetchPlanets();
    }, []);

    return (
        <form
            className="bg-gray-100 rounded-md p-5 max-w-xl mx-auto space-y-4 my-10"
            onSubmit={handleSubmit}
        >
            {contactFields.map((field) => (
                <FormField
                    key={field.name}
                    field={field}
                    value={formData[field.name]}
                    onChange={handleChange}
                    options={field.type === "select" ? planets : []}
                />
            ))}

            <Button type="submit" className="bg-green-600 hover:bg-green-700 text-white p-3">
                Submit
            </Button>
        </form>
    );
};

export default Contact;
