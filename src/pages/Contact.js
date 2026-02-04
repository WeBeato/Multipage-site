import { useLocation } from 'react-router-dom'


export default function Contact() {
    const queryString = useLocation().search;
    const queryParams = new URLSearchParams(queryString);
    const name = queryParams.get('name');

    return (
        <div>
            {
                name
                    ? <h2>Hello {name}, Contact Us  Here...</h2>
                    : <h2>Contact Us  Here...</h2>
            }
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia quos praesentium tempora hic. Atque reprehenderit nulla magnam natus architecto quod hic officia odio! Ratione libero exercitationem quidem velit error nam.</p>
        </div>
    )
}
