import SearchForm from "./SearchForm";
import { useState, useEffect } from "react";
import type { Article } from "../types/article";
import ArticleList from "./ArticleList";
import { fetchArticles } from "../services/articleService";
import Modal from "./Modal";

export default function App() {
    const [articles, setArticles] = useState<Article[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isError, setIsError] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [clicks, setClicks] = useState(() => {
        const savedClicks = window.localStorage.getItem('saved-clicks');
        if (savedClicks !== null) {
            return JSON.parse(savedClicks);
        }

        return 0;
    });

    useEffect(() => {
        localStorage.setItem('saved-clicks', JSON.stringify(clicks))
    }, [clicks]);


    const openModal = () => setIsModalOpen(true);
    const closeModal = () => setIsModalOpen(false);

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
            {articles.length > 0 && <ArticleList items={articles} />}
            <button onClick={openModal}>Open Modal</button>
            {isModalOpen && <Modal onClose={closeModal}>
                <h2>MODAL</h2>
                <p>Modal Content</p>
            </Modal>}
            <button onClick={() => setClicks(clicks + 1)}>You clicked {clicks} times</button>
            <button onClick={() => setClicks(0)}>Reset</button>
        </>
    )
};