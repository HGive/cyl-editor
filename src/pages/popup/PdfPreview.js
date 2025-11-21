import React, {useEffect, useRef, useState} from "react";
import {aiPopup} from "../../component/Popup";
import PdfView from "../../component/PdfView";

const PdfPreview = () => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get('ptoken');
    const page_cd = aiPopup.getOpenerData(token).page_cd;

    const pdfRef = useRef();

    useEffect((e)=>{
        const pdfFileUrl = `/page/preview/` + page_cd;
        pdfRef.current.pdfView(pdfFileUrl);
    }, []);

    return (
        <div className="content-body">
            <h3>PDF 미리보기</h3>
            <div className="tar">
                <PdfView ref={pdfRef}/>
            </div>
        </div>
    );
};

export default PdfPreview;