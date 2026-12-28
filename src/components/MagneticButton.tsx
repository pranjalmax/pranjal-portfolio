import { useState } from "react";
import { motion } from "framer-motion";
import type { HTMLMotionProps } from "framer-motion";

type MagneticButtonProps = {
    children: React.ReactNode;
    innerClassName?: string;
} & (
    | (HTMLMotionProps<"a"> & { href: string })
    | (HTMLMotionProps<"div"> & { href?: never })
);

const MagneticButton = (props: MagneticButtonProps) => {
    const { children, className = "", innerClassName = "", ...rest } = props;

    const [position, setPosition] = useState({ x: 0, y: 0 });

    const handleMouse = (e: React.MouseEvent) => {
        const { clientX, clientY } = e;
        const { height, width, left, top } =
            e.currentTarget.getBoundingClientRect();
        const middleX = clientX - (left + width / 2);
        const middleY = clientY - (top + height / 2);
        setPosition({ x: middleX * 0.15, y: middleY * 0.15 });
    };

    const reset = () => {
        setPosition({ x: 0, y: 0 });
    };

    const content = (
        <motion.div
            className={innerClassName} // Apply innerClassName here
            style={{ position: "relative" }}
            animate={{ x: position.x, y: position.y }}
            transition={{
                type: "spring",
                stiffness: 150,
                damping: 15,
                mass: 0.1,
            }}
        >
            {children}
        </motion.div>
    );

    if (rest.href !== undefined) {
        return (
            <motion.a
                className={className}
                onMouseMove={handleMouse}
                onMouseLeave={reset}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                {...rest}
            >
                {content}
            </motion.a>
        );
    }

    return (
        <motion.div
            className={className}
            onMouseMove={handleMouse}
            onMouseLeave={reset}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{ cursor: "pointer" }}
            {...rest}
        >
            {content}
        </motion.div>
    );
};

export default MagneticButton;
