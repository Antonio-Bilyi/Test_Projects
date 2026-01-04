// import ClickCounter from "./ClickCounter";
import { useState } from "react";

export default function App() {
    const [clicks, setClicks] = useState<number>(0);
    const [isOpen, setIsOpen] = useState<boolean>(false);

    const handleClick = () => {
        setClicks(clicks + 1);
    };

    const toggleMessage = () => {
        setIsOpen(!isOpen);
    };

    return (
        <>
            <button onClick={handleClick}>Clicks: {clicks}</button>
            <button onClick={toggleMessage}>
                {isOpen ? 'Hide Message' : 'Show Message'}
            </button>

            {isOpen && <p>I am toggled!</p>}
        </>   
    )
};