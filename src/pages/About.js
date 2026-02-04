import { Routes, Route } from "react-router-dom";
import Webeato from './Webeato'

export default function About() {
    return (
        <div>
            <h2>About Page</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia quos praesentium tempora hic. Atque reprehenderit nulla magnam natus architecto quod hic officia odio! Ratione libero exercitationem quidem velit error nam.</p>

            <Routes>
                <Route path="/webeato" element={<Webeato />} />
            </Routes>
        </div>

    )
}
