import { Outlet } from "react-router-dom";
import MainNav from "./MainNavigation";

function RootLayout(){
    return <>
    <MainNav />
    <main>
    <Outlet/>
    </main>
    </>
}

export default RootLayout;
