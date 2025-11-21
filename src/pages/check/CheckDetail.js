import React, {useContext, useEffect, useState, useRef} from "react";
import {useLocation} from "react-router-dom";
import Editor from "../../component/Editor";
import PdfView from "../../component/PdfView";
import {commonApiGET, commonApiPOST} from "../../api/commonApi";
import {Base64} from "js-base64";
import {Dialog} from "../../component/Dialog";
import {useNavigate} from "react-router";
import Modal from "../../component/Modal";
import {useForm} from "react-hook-form";
import LoadingContext from "../../context/LoadingContext";
import {faMagnifyingGlass} from "@fortawesome/free-solid-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import AuthContext from "../../context/AuthContext";
import {aiPopup} from "../../component/Popup";


const CheckDetail = () => {
    const location = useLocation();
    const [pageInfo, setPageInfo] = useState(location.state);
    const [editorOption, setEditorOption] = useState({});
    const [files, setFiles] = useState([]);
    const pdfRef = useRef();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);
    const { showLoading, hideLoading } = useContext(LoadingContext); // 로딩오버레이

    //반려 모달 설정
    const [refuseModalToggle, setRefuseModalToggle] = useState(false);
    //반려이력 모달 설정
    const [refuseHistModalToggle, setRefuseHistModalToggle] = useState(false);
    const formPageRefuse = useForm({mode: "onChange"});

    //페이지 본문 출력
    const pageView = async () => {
        try {
            if(pageInfo.page_cd){
                if(pageInfo.page_wr_mode === 'E'){ //에디터페이지
                    const pageData = {page_cd : pageInfo.page_cd}
                    const response = await commonApiGET('/page/editor/info', pageData);
                    const editContent = Base64.decode(response.edit_content ?? "");
                    const mode = 'view';
                    setEditorOption({id:'editorpage', content: editContent, mode: mode});
                } else if(pageInfo.page_wr_mode === 'F' || pageInfo.page_wr_mode === 'O') { //파일등록 페이지
                    const pageData = {page_cd : pageInfo.page_cd}
                    const response = await commonApiGET('/page/file/info', pageData);
                    if(response.list != null){
                        setFiles(response.list);
                    } else {
                        setFiles([]);
                    }
                }
            }
        } catch (error) {
            console.error("!!!!! ERROR EDIT SELECT !!!!! ", error);
        }
    }

    useEffect(()=>{
        pageView();
    },[]);

    useEffect( () => {
        if (pageInfo.page_wr_mode === 'F' || pageInfo.page_wr_mode === 'O') {
            if(files.length > 0){
                if(pageInfo.page_wr_mode === 'F'){
                    const pdfFileUrl = `/page/pdf/${files[0].pdf_seq}/page`;
                    pdfRef.current.pdfView(pdfFileUrl);
                } else {
                    const pdfFileUrl = `/page/pdf/${files[0].pdf_seq}/office`;
                    pdfRef.current.pdfView(pdfFileUrl);
                }
            } else {
                pdfRef.current.pdfView();
            }
        }
    }, [files])

    //점검승인
    const approvalPage = async () => {
        var options = {icon: 'warning',
            title: '페이지 점검 승인',
            text: '해당 페이지를 점검 승인하시겠습니까?',
        };
        Dialog.confirm(options,async function() {
            const checkedCd =  [pageInfo.page_cd];
            const pageData = {page_cd_list : checkedCd};
            try {
                showLoading();
                const response = await commonApiPOST('/check/approval', pageData);
                const data = response.data;
                hideLoading();
                if (data.result) {
                    alert(data.message);
                    navigate('/check');
                } else {
                    alert(data.message);
                }
            } catch (error) {
                hideLoading();
                console.error("!!!!! ERROR PAGE CHECK !!!!! ", error);
            }
        });
    }

    //점검반려
    const refusePage = async () => {
        const isValid = await formPageRefuse.trigger(); // formA 필드 유효성 검사
        if (isValid) {
            const formData = formPageRefuse.getValues(); // formA 필드 데이터
            const checkedCd = [pageInfo.page_cd];
            const pageData = {...formData, page_cd_list: checkedCd};
            try {
                showLoading();
                const response = await commonApiPOST('/check/refuse', pageData);
                const data = response.data;
                hideLoading();
                if (data.result) {
                    alert(data.message);
                    setRefuseModalToggle(false);
                    navigate('/check');
                } else {
                    alert(data.message);
                }
            } catch (error) {
                hideLoading();
                console.error("!!!!! ERROR PAGE CHECK !!!!! ", error);
            }
        } else {
            console.log("유효성 실패")
        }
    }

    //반려이력 팝업 오픈
    const returnHistPopup = (page_cd) => {
        const view = 'ReturnHistPopup';
        const settings = {width : 500, height : 600, center : 1, resizable : 0};
        //팝업창 전송 데이터 페이지별 설정
        const postData = {
            page_cd: page_cd
        };

        const winObj = aiPopup.open(view, settings,false, 'ReturnHistPopup', postData);
    }

    return (
        <div className="content-body">
            <div className="box-body" style={{marginBottom: "15px"}}>
                <div className="row">
                    <div className="col-xs-6">
                        <div className="input-group">
                            <span className="search-tit">연구과제명</span>
                            <input type="text" value={pageInfo.pjt_nm} className="input-none" readOnly={true} />
                            <span className="search-tit">노트명</span>
                            <input type="text" value={pageInfo.note_nm} className="input-none" readOnly={true} />
                            <span className="search-tit">페이지명</span>
                            <input type="text" value={pageInfo.page_nm} className="input-none" readOnly={true} />
                            <span className="search-tit">작성방법</span>
                            <input type="text" value={pageInfo.page_wr_mode === 'F' ? "파일" : pageInfo.page_wr_mode === 'E' ? "에디터" : ""} className="input-none" readOnly={true} />
                            <span className="search-tit">점검요청자</span>
                            <input type="text" value={pageInfo.request_mngt_nm} className="input-none" readOnly={true} />
                            <span className="search-tit">점검요청일시</span>
                            <input type="text" value={pageInfo.display_request_dt} className="input-none" readOnly={true} />
                        </div>
                    </div>
                </div>

                {pageInfo.page_wr_mode === 'F' && files && (
                    <div className="row">
                        <div className="col-xs-12 col-md-12">
                            <table className="cyl-table">
                                <thead className="cyl-thead">
                                <tr className="cyl-thead-tr">
                                    <th className="cyl-thead-th" style={{width:"60%"}}>
                                        <span style={{ marginLeft: "5px" }}>파일명</span>
                                    </th>
                                    <th className="cyl-thead-th" style={{width:"10%"}}>
                                        <span style={{ marginLeft: "5px" }}>파일크기</span>
                                    </th>
                                    <th className="cyl-thead-th" style={{width:"16%"}}>
                                        <span style={{ marginLeft: "5px" }}>생성일자</span>
                                    </th>
                                    <th className="cyl-thead-th"  style={{width:"7%"}}>
                                        <span style={{ marginLeft: "5px" }}>보기</span>
                                    </th>
                                </tr>
                                </thead>
                                <tbody>
                                {files && files.map((file, index) => (
                                    <tr key={file.file_seq}>
                                        <td>{file.file_org_nm}</td>
                                        <td style={{textAlign:"center"}}>{(file.file_size / 1024).toFixed(1)} KB</td>
                                        <td style={{textAlign:"center"}}>{file.create_dttm_str}</td>
                                        <td style={{textAlign:"center"}}>
                                            <button onClick={() => pdfRef.current.pdfView(`/page/pdf/${files[0].pdf_seq}/page`)} style={{ marginLeft: '10px' }}>
                                                <FontAwesomeIcon icon={faMagnifyingGlass} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                <div className="row">
                    <div className="col-xs-12 col-md-12">
                        <div className="page-cmd">
                            {(pageInfo.page_status === 'A') && (pageInfo.check_mngt_no == user.user_mngt_no) && (
                                <>
                                    <button className="btn btn-default btn-primary btn-request mr10" onClick={approvalPage}>승인</button>
                                    <button className="btn btn-default btn-request mr10" onClick={() => setRefuseModalToggle(true)}>반려</button>
                                    <button className="btn btn-default btn-request" onClick={() => returnHistPopup(pageInfo.page_cd)}>반려이력조회</button>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <div className="page">
                <div className="page-detail">
                    <div className="page-content">
                        {pageInfo != null && pageInfo.page_wr_mode === 'E' && Object.keys(editorOption).length > 0 ? <Editor option={editorOption}/> :
                             pageInfo.page_wr_mode === 'F' || pageInfo.page_wr_mode === 'O' ? <PdfView ref={pdfRef}/> : ''
                        }
                    </div>
                </div>
            </div>

            {/*반려 모달*/}
            <Modal
                isOpen={refuseModalToggle}
                onClose={() => setRefuseModalToggle(false)}
                header={<div className="modal-header-title">반려사유 등록</div>}
                body={
                    <form className="formPageRefuse">
                        <div className="content-inner-body">
                            <table className="board_view_area">
                                <colgroup>
                                    <col width={"13%"} />
                                    <col width={"*"} />
                                </colgroup>
                                <tbody>
                                <tr>
                                    <th>반려내용</th>
                                    <td>
                                        <textarea className="enter-index-input" {...formPageRefuse.register("refuse_desc")}/>
                                    </td>
                                </tr>
                                </tbody>
                            </table>
                        </div>
                    </form>
                }
                footer={
                    <div className="btn-area btn_area_right">
                        <button className="btn btn-default btn-primary btn-refuse" onClick={() => refusePage()}>확인</button>
                        <button className="btn btn-default btn-cancle" onClick={() => setRefuseModalToggle(false)}>취소</button>
                    </div>
                }
            />
        </div>
    )
}

export default CheckDetail;