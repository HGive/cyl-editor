import React, { useEffect, useState } from 'react';

const LoadingOverlay = ({ visible, message = "처리 중입니다..." }) => {
    const [showLoading, setShowLoading] = useState(false);

    useEffect(() => {
        let timer;

        if (visible) {
            timer = setTimeout(() => {
                setShowLoading(true);
                document.body.style.overflow = "hidden"; // 스크롤 방지
            }, 100); // 100ms 지연
        } else {
            setShowLoading(false);
            document.body.style.overflow = "auto";
        }

        return () => {
            if (timer) {
                clearTimeout(timer);
            }
        };
    }, [visible]);

    if (!showLoading) return null;

    return (
        <div className="loading-overlay">
            <div className="spinner"></div>
            <div className="message">{message}</div>
        </div>
    );
};

export default LoadingOverlay;
