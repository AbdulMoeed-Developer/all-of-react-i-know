import { Link } from "react-router-dom";

function HomePage(){
    return <>
        <h1>HOMEE</h1>
        <p>Go to <Link to="products">the products page!</Link></p>
    </>
}

export default HomePage;