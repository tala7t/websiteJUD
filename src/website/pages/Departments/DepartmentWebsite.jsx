import { useEffect, useState } from "react";
import Banner from "../../components/Banner/Banner";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineAcademicCap, HiOutlineSearch, HiX, HiOutlineClock } from "react-icons/hi";
import { Helmet } from "react-helmet-async"; 
import './DepartmentWebsite.css';
import { useAPI } from "../../context/API";
import { useTranslation } from "react-i18next";


const DepartmentWebsite = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedDept, setSelectedDept] = useState(null); 
    const { data, fetchDepartments} = useAPI();
    const [isLoading, setIsLoading] = useState(true);
    const { t, i18n } = useTranslation();
    useEffect(() => {
        const loadData = async () => {
            try {
                if (fetchDepartments) {
                    await fetchDepartments();
                    
                }
            } catch (error) {
                console.error("Error fetching departments:", error);
            } finally {
                setIsLoading(false);
            }
        };
        loadData();
    }, []);

    const getDeptExtraDetails = (nameEn = "") => {
        const infoMap = {
            "Administration": { icon: "💼", duration:  t("four_years") },
            "Pharmacy": { icon: "💊", duration: t("five_years") },
            "Architectural Engineering": { icon: "🏛️", duration: t("five_years") },
            "Civil Engineering": { icon: "🏗️", duration: t("five_years") },
            "Information Engineering": { icon: "💻", duration: t("five_years") },
            "Software Engineering": { icon: "💻", duration: t("five_years") },
            "Artificial Intelligence": { icon: "🤖", duration: t("five_years") },
            "Information Systems": { icon: "📊", duration: t("four_years") },
        };

        const key = Object.keys(infoMap).find(k => nameEn.toLowerCase().includes(k.toLowerCase()));
        return infoMap[key] || { icon: "🎓", duration: "4 Years" };
    };

    const apiDepartments = Array.isArray(data?.departments) ? data.departments : [];

    const defaultDepartments = [
        { 
            college: "College of Management", 
            name_ar: "قسم الإدارة", 
            name_en: "Administration Department", 
            description_ar: "يهدف القسم إلى إعداد كوادر مؤهلة في مجالات الإدارة والقيادة.",
            description_en: "The department aims to prepare qualified cadres in the fields of management and leadership."
        },
        { 
            college: "College of Pharmacy", 
            name_ar: "قسم الصيدلة", 
            name_en: "Pharmacy Department", 
            description_ar: "دراسة العلوم الصيدلانية وتطوير الأدوية والرعاية الصحية.",
            description_en: "Study of pharmaceutical sciences, drug development, and healthcare."
        },
        { 
            college: "College of Engineering", 
            name_ar: "قسم هندسة العمارة", 
            name_en: "Architectural Engineering Department", 
            description_ar: "التركيز على التصميم المعماري والابتكار في البناء المستدام.",
            description_en: "Focus on architectural design and innovation in sustainable construction."
        },
        { 
            college: "College of Engineering", 
            name_ar: "قسم الهندسة المدنية", 
            name_en: "Civil Engineering Department", 
            description_ar: "تصميم وتشييد البنية التحتية والمباني والجسور.",
            description_en: "Design and construction of infrastructure, buildings, and bridges."
        },
        { 
            college: "College of Engineering", 
            name_ar: "قسم الهندسة المعلوماتية", 
            name_en: "Information Engineering Department", 
            description_ar: "تطوير الأنظمة البرمجية والشبكات وتقنيات المعلومات الحديثة.",
            description_en: "Development of software systems, networks, and modern information technologies."
        }
    ];

    const finalDepartmentsList = apiDepartments.length > 0 ? apiDepartments : defaultDepartments;

    const filteredDepts = finalDepartmentsList.filter(dept => {
        const nameAr = dept?.name_ar || "";
        const nameEn = dept?.name_en || "";
        const college = dept?.college || "";
        const search = searchTerm.toLowerCase();

        return (
            nameAr.includes(searchTerm) || 
            nameEn.toLowerCase().includes(search) ||
            college.toLowerCase().includes(search)
        );
    });
    const lang = i18n.language === 'ar' ? 'ar' : 'en';

    return (
        <>
            <Helmet>
                <title>{t("academic_departments_title")}</title>
                                <html lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} />
                <meta name="description" content={t("academic_departments_description")} />
                <meta name="keywords" content={t("academic_departments_keywords")} />
            </Helmet>

            <Banner title={t("academic_departments")} />
            
            <main className="department-container">
                <section className="search-section" aria-labelledby="page-title">
                    <h1 id="page-title" className="main-title">{t("academic_departments")}</h1>
                    <div className="search-wrapper">
                        <HiOutlineSearch className="search-icon" />
                        <input 
                            type="text" 
                            placeholder={t("search_department")} 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </section>

                {isLoading && apiDepartments.length === 0 ? (
                    <div className="w-full text-center py-12">
                        <p className="text-lg text-gray-500">{t("loading_departments")}</p>
                    </div>
                ) : (
                    <motion.div layout className="department-grid">
                        <AnimatePresence mode="popLayout">
                            {filteredDepts.map((item, index) => {
                                const extraDetails = getDeptExtraDetails(item?.name_en);
                                const combinedItem = { ...item, ...extraDetails };

                                return (
                                    <motion.div 
                                        layout
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        transition={{ duration: 0.3, delay: index * 0.05 }}
                                        className="dept-card" 
                                        key={item.id || `dept-${index}`}
                                        onClick={() => setSelectedDept(combinedItem)} 
                                    >
                                        <div className="card-header">
                                            <span className="dept-icon">{combinedItem.icon}</span>
                                            <div className="college-tag">
                                                <HiOutlineAcademicCap />
                                                {combinedItem.college}
                                            </div>
                                        </div>
                                        
                                        <div className="card-body">
                                            <h3 className="name-en">{combinedItem.name_en}</h3>
                                            <h3 className="name-ar">{combinedItem.name_ar}</h3>
                                            <div className="duration-tag-inline flex items-center gap-x-1 text-sm text-gray-500 mt-2">
                                                <HiOutlineClock />
                                                <span>{combinedItem.duration}</span>
                                            </div>
                                        </div>
                                        
                                        <div className="card-footer">
                                            <button className="view-details">{t("view_details")}</button>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </AnimatePresence>
                    </motion.div>
                )}

                {filteredDepts.length === 0 && !isLoading && (
                    <p className="no-results text-center py-8">{t("no_search_results")}</p>
                )}
            </main>

            <AnimatePresence>
                {selectedDept && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="modal-overlay"
                        onClick={() => setSelectedDept(null)}
                    >
                        <motion.div 
                            initial={{ scale: 0.8, y: 50 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.8, y: 50 }}
                            className="modal-content"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button className="close-modal" onClick={() => setSelectedDept(null)} aria-label="Close modal">
                                <HiX />
                            </button>
                            
                            <div className="modal-header">
                                <span className="modal-icon">{selectedDept.icon}</span>
                                <h2>{selectedDept.name_ar}</h2>
                                <h3>{selectedDept.name_en}</h3>
                            </div>

                            <div className="modal-body">
                                <div className="info-grid grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                                    <div className="info-item flex items-center gap-x-2 p-3 bg-gray-50 rounded-lg">
                                        <HiOutlineAcademicCap className="text-xl text-amber-500" />
                                        <div>
                                            <p className="text-xs text-gray-400"> {t("college")}</p>
                                            <strong>{selectedDept.college.name_en}</strong>
                                        </div>
                                    </div>
                                   
                                    <div className="info-item flex items-center gap-x-2 p-3 bg-gray-50 rounded-lg">
                                        <HiOutlineClock className="text-xl text-amber-500" />
                                        <div>
                                            <p className="text-xs text-gray-400"> {t("study_duration")}</p>
                                            <strong>{selectedDept.duration}</strong>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="description border-t border-gray-100 pt-3">
                                    <p className="text-gray-700 mb-2">{selectedDept.description_ar}</p>
                                    <p className="desc-en text-gray-400 text-sm">{selectedDept.description_en}</p>
                                </div>
                            </div>

                            <div className="modal-footer">
                                <button className="btn-primary" onClick={() => setSelectedDept(null)}>  {t("close")}</button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}

export default DepartmentWebsite;