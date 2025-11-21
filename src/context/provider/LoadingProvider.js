import React, { useState } from 'react';
import LoadingContext from '../LoadingContext';
import LoadingOverlay from '../../component/LoadingOverlay';

const LoadingProvider = ({ children }) => {
    const [visible, setVisible] = useState(false);

    const showLoading = (minDelay = 500) => {
        setVisible(true);
    };

    const hideLoading = () => {
        setTimeout(() => setVisible(false), 200); // 최소 노출시간
    }

    return (
        <LoadingContext.Provider value={{ showLoading, hideLoading }}>
            {children}
            <LoadingOverlay visible={visible}/>
        </LoadingContext.Provider>
    );
};

export default LoadingProvider;
