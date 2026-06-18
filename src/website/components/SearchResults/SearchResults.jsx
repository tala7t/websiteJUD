import { useAPI } from '../../context/API';
const SearchResults = () => {
    const { data } = useAPI();
    const { searchResults, searchLoading, searchKeyword } = data;

    if (searchLoading) return <p>جاري البحث...</p>;

    return (
        <div>
            <h2>نتائج البحث عن: {searchKeyword}</h2>
            
            <h3>المقالات ({searchResults.articles.length})</h3>
            {searchResults.articles.map(item => (
                <div key={item.id}>{item.title_ar}</div>
            ))}

            <h3>الأحداث ({searchResults.events.length})</h3>
            {searchResults.events.map(item => (
                <div key={item.id}>{item.title_ar}</div>
            ))}
            
        </div>
    );
};

export default SearchResults;