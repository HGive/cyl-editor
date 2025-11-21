import React, { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import PdfView from "../../component/PdfView";
import { faXmark, faDownload, faMagnifyingGlass, faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { commonApiGET, commonApiPOST, commonApiGETFileDownload } from "../../api/commonApi";

const ShareDetail = () => {
    const location = useLocation();
    const pdfRef = useRef();

    // 페이지 데이터
    const [pageData, setPageData] = useState(location.state?.page || {});
    const [files, setFiles] = useState([]);
    const [loading, setLoading] = useState(true);

    // 페이지 정보 가져오기
    const getPageInfo = async () => {
        try {
            setLoading(true);

            if (pageData.page_cd) {
                // 파일 정보 가져오기 (파일 타입 페이지인 경우)
                if (pageData.page_wr_mode === 'F') {
                    const pageFileData = { page_cd: pageData.page_cd };
                    const response = await commonApiGET('/page/file/info', pageFileData);
                    if (response.list) {
                        setFiles(response.list);
                    }
                }
            }
        } catch (error) {
            console.error("페이지 정보 가져오기 실패:", error);
        } finally {
            setLoading(false);
        }
    };

    // PDF 뷰어 표시
    const showPdfView = () => {
        if (pageData.page_wr_mode === 'E') {
            // 에디터 페이지인 경우
            if (pageData.page_status === 'C') {
                // 점검완료 페이지
                const pdfFileUrl = `/page/timestamp/${pageData.page_cd}`;
                pdfRef.current.pdfView(pdfFileUrl);
            }
        } else if (pageData.page_wr_mode === 'F') {
            // 파일 페이지인 경우
            if (files.length > 0) {
                const pdfFileUrl = `/page/pdf/${files[0].pdf_seq}/page`;
                pdfRef.current.pdfView(pdfFileUrl);
            }
        }
        else if(pageData.page_wr_mode === 'O'){
            if(files.length > 0 && files[0].pdf_seq > 0) {
                const pdfFileUrl = `/page/timestamp/${pageData.page_cd}`;
                pdfRef.current.pdfView(pdfFileUrl);
            }
        }
    };

    // 원본 파일 다운로드
    const downloadFile = async (fileSeq) => {
        try {
            await commonApiGETFileDownload(`/page/file/download/${fileSeq}`);
        } catch (error) {
            console.error("파일 다운로드 실패:", error);
            alert("파일 다운로드에 실패했습니다.");
        }
    };

    // 시점인증완료 파일 다운로드 (점검완료 페이지)
    const downloadTimestampFile = async () => {
        try {
            await commonApiGETFileDownload(`/page/timestamp/${pageData.page_cd}`);
        } catch (error) {
            console.error("시점인증 파일 다운로드 실패:", error);
            alert("시점인증 파일 다운로드에 실패했습니다.");
        }
    };

    // 컴포넌트 마운트 시 데이터 로드
    useEffect(() => {
        if (pageData.page_cd) {
            getPageInfo();
        }
    }, [pageData.page_cd]);

    // 파일 정보 변경 시 PDF 뷰어 업데이트
    useEffect(() => {
        if (!loading) {
            showPdfView();
        }
    }, [files, loading]);

    if (loading) {
        return <div>로딩 중...</div>;
    }

    return (
        <div className="content-body">
            <div className="content-inner-body">
                <table className="board_view_area">
                    <colgroup>
                        <col width={"13%"} />
                        <col width={"37%"} />
                        <col width={"13%"} />
                        <col width={"37%"} />
                    </colgroup>
                    <tbody>
                    <tr>
                        <th>페이지명</th>
                        <td>
                            <input
                                type="text"
                                value={pageData.page_nm || ''}
                                className="input-none"
                                readOnly={true}
                            />
                        </td>
                        <th>작성방법</th>
                        <td>
                            <input
                                type="text"
                                value={pageData.page_wr_mode === 'F' ? "파일" : pageData.page_wr_mode === 'E' ? "에디터" : ""}
                                className="input-none"
                                readOnly={true}
                            />
                        </td>
                    </tr>
                    <tr>
                        <th>페이지 상태</th>
                        <td>
                            <input
                                type="text"
                                value={
                                    pageData.page_status === 'W' ? '작성중' :
                                        pageData.page_status === 'A' ? '점검중' :
                                            pageData.page_status === 'R' ? '반려' :
                                                pageData.page_status === 'C' ? '점검완료' : ''
                                }
                                className="input-none"
                                readOnly={true}
                            />
                        </td>
                        <th>생성일시</th>
                        <td>
                            <input
                                type="text"
                                value={pageData.display_create_dt || ''}
                                className="input-none"
                                readOnly={true}
                            />
                        </td>
                    </tr>

                    {/* 점검완료 페이지의 PDF 다운로드 */}
                    {pageData.page_status === 'C' && (
                        <tr>
                            <th>PDF 파일 다운로드</th>
                            <td colSpan="3">
                                <a
                                    className="mr5"
                                    onClick={() => downloadTimestampFile()}
                                    style={{ cursor: 'pointer' }}
                                >
                                    <FontAwesomeIcon icon={faDownload} />
                                    {pageData.page_nm}.pdf
                                </a>
                                <a
                                    onClick={() => pdfRef.current.pdfView(pageData.page_cd, "editor")}
                                    style={{ cursor: 'pointer', marginLeft: '10px' }}
                                >
                                    <FontAwesomeIcon icon={faMagnifyingGlass} />
                                </a>
                            </td>
                        </tr>
                    )}

                    {/* 파일 타입 페이지의 파일 목록 */}
                    {pageData.page_wr_mode === 'F' && (
                        <tr>
                            <th>업로드 파일 목록</th>
                            <td colSpan="3">
                                <table className="cyl-table">
                                    <thead className="cyl-thead">
                                    <tr className="cyl-thead-tr">
                                        <th className="cyl-thead-th" style={{width:"50%"}}>
                                            <span style={{ marginLeft: "5px" }}>파일명</span>
                                        </th>
                                        <th className="cyl-thead-th" style={{width:"15%"}}>
                                            <span style={{ marginLeft: "5px" }}>파일크기</span>
                                        </th>
                                        <th className="cyl-thead-th" style={{width:"20%"}}>
                                            <span style={{ marginLeft: "5px" }}>생성일자</span>
                                        </th>
                                        <th className="cyl-thead-th" style={{width:"15%"}}>
                                            <span style={{ marginLeft: "5px" }}>다운로드/보기</span>
                                        </th>
                                    </tr>
                                    </thead>
                                    <tbody>
                                    {files && files.length > 0 ? (
                                        files.map((file, index) => (
                                            <tr key={file.file_seq}>
                                                <td>{file.file_org_nm}</td>
                                                <td style={{textAlign:"center"}}>
                                                    {(file.file_size / 1024).toFixed(1)} KB
                                                </td>
                                                <td style={{textAlign:"center"}}>
                                                    {file.create_dttm_str}
                                                </td>
                                                <td style={{textAlign:"center"}}>
                                                    <button
                                                        onClick={() => downloadFile(file.file_seq)}
                                                        style={{ marginRight: '10px' }}
                                                    >
                                                        <FontAwesomeIcon icon={faDownload} />
                                                    </button>
                                                    <button
                                                        onClick={() => pdfRef.current.pdfView(file.pdf_seq, "page")}
                                                    >
                                                        <FontAwesomeIcon icon={faMagnifyingGlass} />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="4" style={{textAlign:"center"}}>
                                                업로드된 파일이 없습니다.
                                            </td>
                                        </tr>
                                    )}
                                    </tbody>
                                </table>
                            </td>
                        </tr>
                    )}
                    </tbody>
                </table>
            </div>

            {/* PDF 뷰어 영역 */}
            <div className="pdf-viewer-area" style={{ marginTop: '20px' }}>
                <PdfView ref={pdfRef} />
            </div>
        </div>
    );
};

export default ShareDetail;