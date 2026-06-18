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
        programs:[]
    },
    searchLoading: false,
    searchKeyword: '',
});


    const api = ' https://greedy-bagged-ozone.ngrok-free.dev/api/v1';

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

    const fetchAllDataLocal = useCallback(async (endpoint) => {
        try {
            // نطلب الصفحة الأولى بحجم كبير (100) لتقليل عدد الطلبات
            const firstRes = await axios.get(`${api}${endpoint}?page=1&page_size=100`);
            let allResults = firstRes.data.results ?? (Array.isArray(firstRes.data) ? firstRes.data : []);

            const count = firstRes.data.count ?? 0;
            const pageSize = 100;
            const totalPages = Math.ceil(count / pageSize);

            if (totalPages > 1) {
                const promises = [];
                for (let page = 2; page <= totalPages; page++) {
                    promises.push(axios.get(`${api}${endpoint}?page=${page}&page_size=${pageSize}`));
                }
                const responses = await Promise.all(promises);
                responses.forEach(r => {
                    const pageResults = r.data.results ?? (Array.isArray(r.data) ? r.data : []);
                    allResults = [...allResults, ...pageResults];
                });
            }
            return allResults;
        } catch (error) {
            console.error(`Error fetching ${endpoint}:`, error);
            return [];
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
    const handleGlobalSearch = async (keyword, navigate = null, targetPage = '/search-results') => {
        if (!keyword.trim()) return;
        const searchWord = keyword.trim().toLowerCase();

        setData((prev) => ({ ...prev, searchLoading: true, searchKeyword: keyword.trim() }));

        const endpoints = [
            { key: 'events',         path: '/news/events/' },
            { key: 'advertisements', path: '/news/announcements/' },
            { key: 'articles',       path: '/news/articles/' },
            { key: 'colleges',       path: '/academics/colleges/' },
            { key: 'departments',    path: '/academics/departments/' },
            { key: 'staff',          path: '/academics/staff/' },
            { key: 'pages',          path: '/core/pages/' },
            { key: 'services',       path: '/services/list/' },
            { key: 'libraries',      path: '/services/library/' },
            { key: 'jobs',           path: '/careers/postings/' },
        ];

        try {
            // 1. جلب كل البيانات من كل الـ endpoints
            const allDataResults = await Promise.all(
                endpoints.map(e => fetchAllDataLocal(e.path))
            );

            const newSearchResults = {};

            endpoints.forEach(({ key }, index) => {
                const items = allDataResults[index];
                
                newSearchResults[key] = items.filter(item => {
                    const titleAr = (item.title_ar || item.title || "").toLowerCase();
                    const titleEn = (item.title_en || "").toLowerCase();
                    const content = (item.content || item.description || item.body || "").toLowerCase();
                    
                    return titleAr.includes(searchWord) || 
                           titleEn.includes(searchWord) || 
                           content.includes(searchWord);
                });
            });

            setData((prev) => ({
                ...prev,
                searchResults: newSearchResults,
                searchLoading: false,
            }));

        } catch (error) {
            console.error('خطأ في البحث المحلي الشامل:', error);
            setData((prev) => ({ ...prev, searchLoading: false }));
        }

        if (navigate) {
            navigate(targetPage);
        }
    };

    return (
        <API.Provider value={{
            data, setData,
            fetchColleges, fetchDepartments, fetchStaff, fetchPage,
            fetchAdmission, fetchServices, fetchLibraries, fetchJop,
            fetchEvents, fetchEventData,
            fetchAdvertisements, fetchArticles, fetchArticleData,
            handleGlobalSearch,
            fetchPrograms
        }}>
            {children}
        </API.Provider>
    );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAPI = () => {
    return useContext(API);
};
