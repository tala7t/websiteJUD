import './Category.css'; 
import { GrTechnology } from "react-icons/gr";
import { MdLocalPharmacy } from "react-icons/md";
import { MdOutlineBusinessCenter } from "react-icons/md";
import { MdArchitecture } from "react-icons/md";
import { MdEngineering } from "react-icons/md";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css/navigation';
import 'swiper/css';
import 'swiper/css/autoplay';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useAPI } from '../../context/API';
import { useTranslation } from 'react-i18next';

const Category = () => {
    const { data } = useAPI();
    const { t, i18n } = useTranslation();
    const isRtl = i18n.dir() === 'rtl';

    const categoriesData = [
        { icon: <MdLocalPharmacy />, path: '/academics/colleges/pharmacy', color: "bg-color-4", keyName: 'pharmacy' },
        { icon: <MdOutlineBusinessCenter />, path: '/academics/colleges/business', color: "bg-color-3", keyName: 'Business management' },
        { icon: <MdArchitecture />, path: '/academics/colleges/architectural', color: "bg-color-2", keyName: 'Architectural Engineering' },
        { icon: <MdEngineering />, path: '/academics/colleges/civil', color: "bg-color-5", keyName: 'Civil Engineering' },
        { icon: <GrTechnology />, path: '/academics/colleges/information', color: "bg-color-1", keyName: 'Information Engineering' },
    ];

    const college = categoriesData.map((cat) => {
        const collegeAPI = data?.colleges?.find(
            (col) => col.name_en.toLowerCase() === cat.keyName.toLowerCase()
        );

        return {
            ...cat,
            id: collegeAPI ? collegeAPI.id : cat.keyName,
            name: collegeAPI 
                ? (isRtl ? collegeAPI.name_ar : collegeAPI.name_en) 
                : t(`colleges.${cat.keyName.toLowerCase().replace(' ', '_')}`, { defaultValue: cat.keyName })
        };
    });

    return (
        <motion.section 
            initial={{ opacity: 0, x: isRtl ? 100 : -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }} 
            viewport={{ once: true, margin: "-100px" }}
            className="py-12 section-category-wrapper"
        >
            <div className="container mx-auto px-4">
                <div className="category-bg category-margin">
                    <div className="flex flex-col lg:flex-row items-center gap-y-8">
                        
                        <div className="w-full lg:w-1/3 px-4">
                            <div className="category-text text-center lg:text-start">
                                <h2 className="text-2xl md:text-3xl font-bold text-gray-800 leading-tight">
                                    {t("best_platform_title")}
                                </h2>
                            </div>
                        </div>

                        <div className="w-full lg:w-2/3 px-4">
                            <div className="category-slider slider-active">
                                <Swiper
                                    key={i18n.language}
                                    dir={isRtl ? 'rtl' : 'ltr'}
                                    modules={[Navigation, Autoplay]}
                                    spaceBetween={20}
                                    navigation
                                    autoplay={{ delay: 4000, disableOnInteraction: false }}
                                    loop={college.length > 3}
                                    breakpoints={{
                                        320: {
                                            slidesPerView: 2,
                                            spaceBetween: 15
                                        },
                                        480: {
                                            slidesPerView: 2,
                                            spaceBetween: 15
                                        },
                                        768: {
                                            slidesPerView: 3,
                                            spaceBetween: 20
                                        },
                                        1024: {
                                            slidesPerView: 3,
                                            spaceBetween: 25
                                        }
                                    }}
                                    className="mySwiper py-4"
                                >
                                    {college.map((item) => (
                                        <SwiperSlide key={item.id}>
                                            <Link 
                                                to={item.id ? `/academics/colleges/${item.id}` : item.path}
                                                className="block no-underline group"
                                            >
                                                <div className={`single-category ${item.color} text-center py-8 px-5 rounded-xl shadow-md transition-all duration-300 transform group-hover:-translate-y-2 group-hover:shadow-lg flex flex-col items-center justify-center min-h-[180px]`}>
                                                    <div className="icon text-5xl text-white flex justify-center mb-4 transition-transform duration-300 group-hover:scale-110">
                                                        {item.icon}
                                                    </div>
                                                    <div className="cont w-full">
                                                        <span className="block text-white text-base md:text-lg font-bold font-montserrat line-clamp-2 px-1">
                                                            {item.name}
                                                        </span>
                                                    </div>
                                                </div>
                                            </Link>
                                        </SwiperSlide>
                                    ))}
                                </Swiper>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </motion.section>
    );
};

export default Category;