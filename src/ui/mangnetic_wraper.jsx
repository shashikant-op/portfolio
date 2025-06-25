import { useRef, useState } from "react";
import { motion } from "framer-motion";
import cn from "classnames";

function MagneticWrapper({ children, className }) {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const { x, y } = position;
    const ref = useRef(null);

    const handleMouse = (e) => {
        const { clientX, clientY } = e;
        const boundaryRect = ref.current?.getBoundingClientRect();

        if (boundaryRect) {
            const { width, height, top, left } = boundaryRect;
            const middleX = clientX - (left + width / 2);
            const middleY = clientY - (top + height / 2);
            setPosition({ x: middleX, y: middleY });
        }
    };

    const reset = () => {
        setPosition({ x: 0, y: 0 });
    };

    return (
        <motion.div
            className={cn("relative", className)}
            ref={ref}
            animate={{ x, y }}
            transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
            onMouseMove={handleMouse}
            onMouseLeave={reset}
        >
            {children}
        </motion.div>
    );
}

export default MagneticWrapper;
