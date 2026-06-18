import './SearchBox.css'
import { CiSearch } from "react-icons/ci";
import { useData } from '../../context/StateData'
import { motion } from 'framer-motion';
import { useAPI } from '../../context/API'
import { useState } from 'react'; 
import { useNavigate } from 'react-router-dom'; 

const SearchBox = () => {
    const { setMenu } = useData();
    const { handleGlobalSearch } = useAPI();
    const [searchWord, setSearchWord] = useState(''); 
    const navigate = useNavigate(); 

    const handleMenu = () => {
        setMenu(false);
    };

 const handleSubmit = (e) => {
    e.preventDefault();        
    if (searchWord.trim()) {
        const targetPage = '/search-results'; 
        
        handleGlobalSearch(searchWord, navigate, targetPage);
        
        setMenu(false); 
    }
};

    return (
        <motion.div  
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            key="box"
            className="search-box" 
        >
            <div className="serach-form">
                <div onClick={handleMenu} className="closebtn">
                    <span></span>
                    <span></span>
                </div>
                
                <form onSubmit={handleSubmit}>
                    <input 
                        type="text" 
                        placeholder="Search by keyword..."
                        value={searchWord}
                        onChange={(e) => setSearchWord(e.target.value)} 
                    />
                    <button type="submit"><CiSearch /></button>
                </form>
            </div> 
        </motion.div>
    );
};

export default SearchBox;