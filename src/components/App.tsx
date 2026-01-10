import SearchForm from "./SearchForm";
import { useState } from "react";
import type { Article } from "../types/article";
import ArticleList from "./ArticleList";
import { fetchArticles } from "../services/articleService";


export default function App() {
    const [articles, setArticles] = useState<Article[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isError, setIsError] = useState(false);

    const handleSearch = async (topic: string) => {
        try {
            setIsLoading(true);
            setIsError(false);
            const data = await fetchArticles(topic);
            setIsLoading(false);
            setArticles(data);
        } catch (error) {
            setIsError(true);
            console.log(error);
        } finally {
            setIsLoading(false);
        }
    };


    return (
        <>
            <SearchForm onSubmit={handleSearch} />
            {isLoading && <p>Loading data...</p>}
            {isError && <p>Something went wrong!</p>}
            {articles.length > 0 && <ArticleList items={articles}/>}            
        </>
    )
};