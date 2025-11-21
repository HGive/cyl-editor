import React, { useCallback, useState, forwardRef, useImperativeHandle } from 'react';
import {commonApiGETPdfUrl, commonApiPOST} from "../api/commonApi";

const PdfView = forwardRef((props,ref) => {
    const [pdfUrl, setPdfUrl] = useState(null);

    const pdfView = async (url) => {
        if(url){
            const pdfFileUrl = await commonApiGETPdfUrl(url);
            setPdfUrl(pdfFileUrl);
        } else {
            setPdfUrl();
        }
    };

    useImperativeHandle(ref, () => ({
        pdfView //부모 컴포넌트에서 사용할 함수
    }));

    return (
        <div style={{width:'100%'}}>
            <div>
                {pdfUrl ? (
                    <iframe
                        src={pdfUrl}
                        width="100%"
                        height="900px"
                        title="PDF Viewer"
                        style={{ border: "none" }}
                    />
                ) : (
                    <p>PDF 를 선택하세요</p>
                )}
            </div>
        </div>
    );
});

export default PdfView;