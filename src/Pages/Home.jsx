import TopRated from "../Components/TopRated";
import Upcoming from "../Components/Upcoming";
import Popular from "../Components/Popular";

const Home = () => {
    return(
        <div>
            <TopRated />
            <Popular />
            <Upcoming />
        </div>
    )
}

export default Home;