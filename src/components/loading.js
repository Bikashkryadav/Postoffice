import React from 'react';
import { motion } from 'framer-motion';

function Loading() {
    return (
        <div style={styles.container}>
            <div style={styles.wrapper}>
                <motion.div
                    style={styles.circle}
                    animate={{ rotate: 360 }}
                    transition={{
                        repeat: Infinity,
                        duration: 1,
                        ease: 'linear',
                    }}
                />
            </div>
            <button style={styles.btn}>More...</button>
        </div>
    );
}

const styles = {
    container: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "20px"
    },
    wrapper: {
        background: "none",
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
    },
    circle: {
        width: '30px',
        height: '30px',
        border: '3px solid #ccc',
        borderTop: '3px solid #F65275',
        borderRadius: '50%',
    },
    btn: {
        padding: "8px 16px",
        fontSize: "14px",
        background: "#F65275",
        color: "#fff",
        border: "none",
        borderRadius: "4px",
        cursor: "pointer",
    }
};

export default Loading;
