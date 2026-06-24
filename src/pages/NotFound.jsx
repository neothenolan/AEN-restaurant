import {Link} from "react-router-dom";
export default function NotFound(){return <section className="not-found"><h1>We couldn’t find that plate.</h1><p>Head back to the menu and choose something delicious.</p><Link className="button primary" to="/menu">View menu</Link></section>}
