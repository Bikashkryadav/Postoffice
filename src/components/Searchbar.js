import React, { useState, useRef, useEffect } from "react";
import style from "./style/Searchbar.module.css";
import { request } from "../services/api";
import { useNavigate } from "react-router-dom"; // react-router hook

function Searchbar() {
    const [historybox, setHistorybox] = useState(false);
    const [query, setQuery] = useState("");
    const [results, setResults] = useState([]);
    const wrapperRef = useRef(null);
    const debounceTimer = useRef(null);

    const navigate = useNavigate();

    // Close dropdown if clicked outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
                setHistorybox(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    // Fetch users from backend
    const findUser = async (searchTerm) => {
        if (!searchTerm) {
            setResults([]);
            return;
        }
        try {
            const data = await request(
                `/session/search?query=${encodeURIComponent(searchTerm)}`
            );
            setResults(data);
        } catch (error) {
            console.error(error);
            setResults([]);
        }
    };

    // Handle input with debounce
    const handleChange = (e) => {
        const value = e.target.value;
        setQuery(value);
        setHistorybox(true);

        if (debounceTimer.current) clearTimeout(debounceTimer.current);
        debounceTimer.current = setTimeout(() => {
            findUser(value);
        }, 300);
    };

    // Navigate to Searchpage/profile
    const handleSelectUser = (user) => {
        setQuery(""); // clear input
        setResults([]);
        setHistorybox(false);
        navigate(`/search/${user._id}`, { state: { user } });
    };

    return (
        <div ref={wrapperRef} className={style.search_wrapper}>
            <div
                className={
                    historybox
                        ? style.new_searchbar_contener
                        : style.searchbar_contener
                }
            >
                <input
                    value={query}
                    onChange={handleChange}
                    onClick={() => setHistorybox(true)}
                    className={style.search_bar_input}
                    type="text"
                    placeholder="Search here..."
                />
                <button className={style.search_btn}>
                    <i className="fi fi-sr-member-search"></i>
                </button>
            </div>

            {historybox && (
                <div className={style.search_history_box}>
                    {results.length > 0 ? (
                        results.map((user) => (
                            <div
                                key={user._id}
                                className={style.search_item}
                                onClick={() => handleSelectUser(user)}
                            >
                                <img
                                    src={
                                        user.avatar
                                            ? `${process.env.REACT_APP_API_URL}${user.avatar}`
                                            : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1H8VjnVXzXvTbyZfAnxyQWdnZ9pjtV-Y_kA&s"
                                    }
                                    alt={user.username}
                                    className={style.search_item_avatar}
                                />
                                <p>{user.username}</p>
                            </div>
                        ))
                    ) : (
                        <p>No results found</p>
                    )}
                </div>
            )}
        </div>
    );
}

export default Searchbar;
