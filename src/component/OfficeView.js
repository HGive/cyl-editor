import React, { useCallback, useState, forwardRef, useImperativeHandle } from 'react';
import { commonApiGETPdfUrl, commonApiPOST } from "../api/commonApi";

const OfficeView = forwardRef((props, ref) => {
    const [officeUrl, setOfficeUrl] = useState(null);

    const officeView = async (file) => {
        if (file) {
            const url = btoa(file.file_storage_path + '/' + file.file_mngt_nm);
            setOfficeUrl(`${import.meta.env.VITE_WEBOFFICE_URL}` + `?lang=ko&WOPISrc=` + `${import.meta.env.VITE_CORE_URL}` + `/wopi/files/` + url + '/' + '0000000001' + '/' + '0000000001' + '/' + '0000000001');
        } else {
            setOfficeUrl();
        }
    };

    useImperativeHandle(ref, () => ({
        officeView //부모 컴포넌트에서 사용할 함수
    }));

    return (
        <div style={{ width: '100%' }}>
            <div>
                {officeUrl ? (
                    <iframe
                        src={officeUrl}
                        width="100%"
                        height="900px"
                        title="Office Viewer"
                        style={{ border: "none" }}
                    />
                ) : (
                    <p>WebOffice 를 선택하세요</p>
                )}
            </div>
        </div>
    );
});

export default OfficeView;