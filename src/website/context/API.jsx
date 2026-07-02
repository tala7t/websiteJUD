import { createContext, useCallback, useContext, useState } from "react";
import axios from "axios";

const API = createContext();

export const APIProvider = ({ children }) => {
const [data, setData] = useState({
    colleges: [],
    articles: [],
    searchResults: {
        events: [],
        advertisements: [],
        articles: [],
        colleges: [],
        departments: [],
        staff: [],
        pages: [],
        services: [],
        libraries: [],
        jobs: [],
        programs:[],
     admissions:[],
     research:[]
        
    },
    searchLoading: false,
    searchKeyword: '',
});


    const api = 'http://127.0.0.1:8000/api/v1';

    const fetchData = useCallback(async (key, endpoint, params = '') => {
        try {
            const res = await axios.get(`${api}${endpoint}${params}`);
            const cleanData = res.data && res.data.results ? res.data.results : res.data;
            setData((prev) => ({
                ...prev,
                [key]: cleanData,
            }));
        } catch (error) {
            console.log(error);
        }
    }, []);

  

    const fetchColleges = () => fetchData('colleges', '/academics/colleges/');
    const fetchDepartments = () => fetchData('departments', '/academics/departments/');
    const fetchStaff = () => fetchData('staff', '/academics/staff/');
    const fetchPage = () => fetchData('pages', '/core/pages/');
    const fetchAdmission = () => fetchData('admissions', '/admissions/info/');
    const fetchServices = () => fetchData('services', '/services/list/');
    const fetchLibraries = () => fetchData('libraries', '/services/library/');
    const fetchJop = () => fetchData('jobs', '/careers/postings/');
    const fetchEventData = (id) => fetchData('eventData', `/news/events/${id}`);
    const fetchArticleData = (id) => fetchData('articleData', `/news/articles/${id}`);
    const fetchEvents = (params = '') => fetchData('events', '/news/events/', params);
    const fetchAdvertisements = (params = '') => fetchData('advertisements', '/news/announcements/', params);
    const fetchArticles = (params = '') => fetchData('articles', '/news/articles/', params);
const fetchPrograms=()=>fetchData('programs','/academics/programs/')
const fetchResearch=(params='')=>fetchData('research','/academics/research/',params)


    return (
        <API.Provider value={{
            data, setData,
            fetchColleges, fetchDepartments, fetchStaff, fetchPage,
            fetchAdmission, fetchServices, fetchLibraries, fetchJop,
            fetchEvents, fetchEventData,
            fetchAdvertisements, fetchArticles, fetchArticleData,
            fetchPrograms,
            fetchResearch
        }}>
            {children}
        </API.Provider>
    );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAPI = () => {
    return useContext(API);
};
