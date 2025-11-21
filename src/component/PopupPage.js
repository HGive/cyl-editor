import React, { Suspense, lazy } from 'react';
import { useParams } from 'react-router-dom';

const PopupPage = () => {
    const { page } = useParams();
    console.log(page)
    const PopupBody = lazy(() =>
        import(`../pages/popup/${page}.js`) // .js 확장자 추가
            .catch(() => import('../pages/error/NotFound'))
    );
    return (
        <div>
            <Suspense fallback={<div>로딩 중...</div>}>
                <PopupBody />
            </Suspense>
        </div>
    )
}

export default PopupPage;