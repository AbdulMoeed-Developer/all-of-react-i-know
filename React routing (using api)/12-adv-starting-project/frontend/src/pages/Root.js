import { Outlet } from "react-router-dom";
import MainNav from "../components/MainNavigation";

function RootPage(){
    return (
        <>
        <MainNav/>
        <Outlet/>
        </>
    )
}

export default RootPage;