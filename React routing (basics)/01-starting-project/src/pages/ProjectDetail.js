import { Link, useParams } from "react-router-dom";

function ProductDetail({}){
    const params = useParams();

    return (
        <>
        <h1>Product detail</h1>
        <p>{params.id}</p>
        <p><Link to="..">Back</Link></p>
        </>
    )
}

export default ProductDetail;