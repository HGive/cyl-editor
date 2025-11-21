import React, {useEffect, useState} from "react";
import {commonApiGET, commonApiGETPdfUrl} from "../../api/commonApi";
import RealGridSample from "../../component/RealGridSample";


const Test = () => {
    const [pageList, setPageList] = useState([]);
    const [pdfUrl, setPdfUrl] = useState(null);
    const [pdfType, setPdfType] = useState(null);
    const selectPageList = async () => {
        try {
            const response = await commonApiGET('/page/list', {note_cd:'0000000004'});
            setPageList(response.list);
        } catch (error) {
            console.error("!!!!! ERROR USER SAVE !!!!! ", error);
        }
    }

    const getPageContentPdf = async (page) => {
        setPdfType("에디터 본문");
        const page_cd = page.page_cd;
        const pdfFileUrl = await commonApiGETPdfUrl(`/page/editor/pdf/${page_cd}`);
        setPdfUrl(pdfFileUrl);
    }

    const getPageCoverPdf = async (page) => {
        setPdfType("페이지 커버");
        const page_cd = page.page_cd;
        const coverUrl = await commonApiGETPdfUrl(`/page/cover/pdf/${page_cd}`);
        setPdfUrl(coverUrl);
    }

    const getPageMergePdf = async (page) => {
        setPdfType("페이지 병합");
        const page_cd = page.page_cd;
        const coverUrl = await commonApiGETPdfUrl(`/page/merge/pdf/${page_cd}`);
        setPdfUrl(coverUrl);
    }

    const getPageTimestamp = async (page) => {
        setPdfType("페이지 병합");
        const page_cd = page.page_cd;
        const coverUrl = await commonApiGETPdfUrl(`/page/timestamp/${page_cd}`);
        setPdfUrl(coverUrl);
    }

    useEffect(() => {
        selectPageList();
    }, []);

    return (
        <div>
            <ul>
            {pageList && (
                pageList.map((page, index)=> {
                    return (
                        <li>{page.page_nm}
                            {page.page_wr_mode === 'E' ? <button onClick={() => {getPageContentPdf(page)}}>본문PDF</button> : ''}
                            <button className="ml10" onClick={() => {getPageCoverPdf(page)}}>표지PDF</button>
                            <button className="ml10" onClick={() => {getPageMergePdf(page)}}>병합</button>
                            <button className="ml10" onClick={() => {getPageTimestamp(page)}}>시점인증</button>
                        </li>
                    )
                })
            )}
            </ul>
            {<h1>{pdfType ? pdfType : ''}</h1>}
            {pdfUrl ? (
                <iframe
                    src={pdfUrl}
                    width="50%"
                    height="900px"
                    title="PDF Viewer"
                    style={{ border: "none" }}
                />
            ) : (
                <p>PDF 를 선택하세요</p>
            )}

            <RealGridSample />
        </div>
    )
}

export default Test;