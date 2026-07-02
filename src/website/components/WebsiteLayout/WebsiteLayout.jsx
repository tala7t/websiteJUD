import Header from '../Header/Header'
import Navbar from '../Navbar/Navbar'
import { Outlet } from 'react-router-dom'
import Footer from '../Footer/Footer'
import SearchBox from '../SearchBox/SearchBox'
import { useData } from '../../context/StateData'
import { useAPI } from '../../context/API'
import { useEffect } from 'react'
import NewsTicker from '../News Tricker/NewsTricker'
import Loading from '../Loading/Loading'

const WebsiteLayout = () => {
    const { menu } = useData();
    const { fetchEvents, fetchAdvertisements, fetchArticles,fetchPage} = useAPI();
    const {loading, setLoading} = useData()

    useEffect(() => {
        setLoading(true);
        const getData = async () => {
            await fetchEvents('?page=1&page_size=10&ordering=-event_date');
            await fetchAdvertisements('?page=1&page_size=10&ordering=-publish_date');
            await fetchArticles('?page=1&page_size=10&ordering=-publish_date');
await fetchPage()
             setLoading(false);
        }
        getData()
    }, []);

        if (loading) return <Loading />;


    return (
        <div className="web-page flex flex-col min-h-screen">
            <Header />
            <Navbar />
            
            <main className="flex-grow">
                <Outlet />
            </main>

            <NewsTicker />
            <Footer />

            {menu && <SearchBox />}
            {loading && <Loading/>}
        </div>
    )
}
export default WebsiteLayout