import { useState, useEffect } from "react";
import { FaAngleUp } from "react-icons/fa6";
import "../css/BackToTop.css";

const BackToTop = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
          setIsVisible(window.scrollY > 300); // Show when scrolled down 300px
        };
    
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <button
            type="button"
            className={`sx-top-btn${isVisible ? " is-visible" : ""}`}
            onClick={scrollToTop}
            aria-label="Back to top"
            tabIndex={isVisible ? 0 : -1}
        >
            <FaAngleUp aria-hidden="true" />
        </button>
    )
}

export default BackToTop
