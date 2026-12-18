import Header from "../../components/shared/header/Header";
import Navbar from "../../components/shared/navbar/Navbar";

const MainLayout = ({children}) => {
    return (
        <>
        <Header/>
        <Navbar/>
        {children}
        </>
    );
};

export default MainLayout;