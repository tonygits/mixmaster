import {Link, Outlet, useNavigate, useNavigation} from "react-router-dom";
import Navbar from "../components/Navbar";

function HomeLayout() {
    const navigation = useNavigation();
    const isLoading = navigation.state === 'loading';
    return (
        <div>
            <Navbar/>
            <section className={'page'}>
                {isLoading ? <div className="loading"></div>: <Outlet/>}
            </section>
        </div>
    );
}

export default HomeLayout;
