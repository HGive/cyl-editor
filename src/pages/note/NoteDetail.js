import React, {useContext, useEffect, useState, useRef, useMemo} from "react";
import "../../layout/css/note.css"
import Modal from "../../component/Modal";
import {useForm} from "react-hook-form";
import FormErrorMessage, {validationRules} from "../../component/ValidationRules";
import {commonApiGET, commonApiPOST, commonApiGETFileDownload} from "../../api/commonApi";
import {useLocation} from "react-router-dom";
import Editor from "../../component/Editor";
import { Base64 } from 'js-base64';
import FileDrop from "../../component/FileDrop";
import PdfView from "../../component/PdfView";
import {faXmark, faDownload, faMagnifyingGlass, faTrash, faAngleUp, faAngleDown} from "@fortawesome/free-solid-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import LoadingContext from "../../context/LoadingContext";
import {Dialog} from "../../component/Dialog";
import { Link } from "react-router-dom";
import OfficeView from "../../component/OfficeView";
import {aiPopup} from "../../component/Popup";
import { useAppDispatch, useAppSelector } from "@redux/hooks";
import { NotionEditor } from "@/components/tiptap-templates/notion-like/notion-like-editor";

const NoteDetail = () => {
    const { showLoading, hideLoading } = useContext(LoadingContext); // 로딩오버레이
    const fileRef = useRef();
    const pdfRef = useRef();
    const officeRef = useRef();

    //표지 데이터
    const [covers, setCovers] = useState([]);
    const formCheckReq = useForm({mode: "onChange"});

    //노트상세 데이터
    const location = useLocation();
    const [detail, setDetail] = useState(location.state.noteData);
    const [selectedPage, setSelectedPage] = useState(location.state.pageData);

    //페이지 상세
    const [pageDetailOpen, setPageDetailOpen] = useState(false);

    //페이지 목록
    const [pageList, setPageList] = useState([]);
    //ACTIVE 페이지
    const [activePageId, setActivePageId] = useState(null);
    //선택 페이지 정보
    const [pageInfo, setPageInfo] = useState({page_cd: '', page_nm: '', page_wr_mode: '', display_create_dt: ''});

    //tiptab 에디터
    const editorRef = useRef();

    //raonk 설정 - 메모이제이션을 위해 개별 state로 분리
    const [editorId, setEditorId] = useState('');
    const [editorMode, setEditorMode] = useState('');
    
    // editorOption을 useMemo로 메모이제이션
    const editorOption = useMemo(() => {
        if (!editorId) return {};
        return { id: editorId, mode: editorMode };
    }, [editorId, editorMode]);
    //file upload 설정
    const fileOption = {id:'fileTest', upload_ty:'page'};

    //file upload 모달정보
    const [fileModalToggle, setFileModalToggle] = useState(false);
    const formFileUpload = useForm({mode: "onChange"});

    //file 목록
    const [files, setFiles] = useState([]);

    //페이지 모달 정보
    const [addPageType, setAddPageType] = useState();
    const [pageModalToggle, setPageModalToggle] = useState(false);
    const [pageModalOption, setPageModalOption] = useState({actionType: ''});
    const formA = useForm({mode: "onChange"});

    //페이지 점검 모달 정보
    const [pageCheckModalToggle, setPageCheckModalToggle] = useState(false);

    const [searchIndex, setSearchIndex] = useState({});
    const searchHandle = (e) => {
        const {name, value} = e.target;
        setSearchIndex(prevIndex => ({
            ...prevIndex,
            [name]:value
        }));
        console.log(searchIndex)
    }

    // 검색 버튼 클릭
    const pageSearch = (e) => {
        e.preventDefault();
        // refreshList();
    }

    // 검색 초기화 버튼 클릭
    const SearchReset = (e) => {
        e.preventDefault();
        setSearchIndex({});
        // refreshList();
    }

    //페이지 상세 토글
    const pageDetailToggle = () => {
        setPageDetailOpen(!pageDetailOpen);
    }

    //페이지 리스트
    const getPageList = async () => {
        try {
            const noteData = {note_cd : detail.note_cd}
            const response = await commonApiGET('/page/list', noteData);
            if(response.total > 0){
                setPageList(response.list);
                if(response.list.length > 0){
                    setPageInfo(response.list[0]);
                    setActivePageId(response.list[0].page_cd);
                    if(response.list[0].page_wr_mode === 'F' || response.list[0].page_wr_mode === 'O'){
                        const pageData = {page_cd : response.list[0].page_cd}
                        const response2 = await commonApiGET('/page/file/info', pageData);
                        if(response2.total > 0){
                            setFiles(response2.list);
                        } else {
                            setFiles([]);
                        }
                    } else {
                        let mode = '';
                        if(pageInfo.page_status === 'A'){
                            mode = 'view'  //점검중 페이지 VIEW 모드
                        } else {
                            mode = 'edit'
                        }
                        setEditorId('editorpage');
                        setEditorMode(mode);
                        setFiles([]);
                    }
                }
            } else {
                setEditorId('editorpage');
                setEditorMode('view');
                setFiles([]);
            }
        } catch (error) {
            console.error("!!!!! ERROR PAGE LIST !!!!! ", error);
        }
    }

    //페이지 리스트 렌더링
    const renderPage = (list) => {
        if(list != null){
            return list.map((data, idx) => (
                <div className="page-data" key={data.page_cd}>
                    <a className={`${data.page_cd === activePageId ? 'page-select-on' : 'page-select'}`}
                       onClick={() => {pageSelect(data);
                                       setActivePageId(data.page_cd);
                               }}>
                        <div className="np-mode">{data.no} | {
                            data.page_wr_mode === 'E' ? '에디터' :
                            data.page_wr_mode === 'F' ? '파일' :
                            data.page_wr_mode === 'O' ? '웹오피스' :
                            data.page_wr_mode === 'A' ? 'AI 작성' : '기타'
                        }<FontAwesomeIcon style={{float: "right"}} onClick={() => pageDelete(data.page_cd)} icon={faXmark} color="red"/></div>
                        <div className="np-title">{data.page_nm}</div>
                        <div className="np-status">{data.page_status === 'W' ? '작성중' : data.page_status === 'A' ? '점검중' : data.page_status === 'R' ? '반려' : '점검완료'}</div>
                        <div className="np-date">{data.display_modify_dt}</div>
                    </a>
                </div>
            ));
        }
    }

    //페이지 선택
    const pageSelect = async (data) => {
        //페이지 파일정보 초기화
        if (data.page_wr_mode === 'F' || data.page_wr_mode === 'O'){
            const pageData = {page_cd : data.page_cd}
            const response = await commonApiGET('/page/file/info', pageData);
            if(response.total > 0){
                setFiles(response.list);
            } else {
                setFiles([]);
            }
        }
        
        //선택 페이지 정보 변경
        setPageInfo(data);
    }

    //페이지 본문 출력
    const pageView = async () => {
        try {
            if(pageInfo.page_cd){
                if(pageInfo.page_wr_mode === 'A'){ //AI 작성 페이지
                    const pageData = {page_cd : pageInfo.page_cd}
                    if(pageInfo.page_status === 'C'){ //점검완료 페이지
                        const pdfFileUrl = `/page/timestamp/${pageInfo.page_cd}`;
                        pdfRef.current.pdfView(pdfFileUrl);
                    } else { //작성, 반려, 점검 페이지
                        const response = await commonApiGET('/page/editor/info', pageData);
                        const editContent = Base64.decode(response.edit_content ?? "");
                        let mode = '';
                        if(pageInfo.page_status === 'A'){
                            mode = 'view'  //점검중 페이지 VIEW 모드
                        } else {
                            mode = 'edit'
                        }
                        if(editorRef.current){
                            setEditorId('editorpage');
                            setEditorMode(mode);
                            if(editContent) editorRef.current.editor.commands.setContent(editContent, true);

                            if(mode === 'view'){
                                editorRef.current.editor.setEditable(false);
                            } else {
                                editorRef.current.editor.setEditable(true);
                            }
                        } else {
                            setEditorId('editorpage');
                            setEditorMode(mode);
                        }
                    }
                } else if(pageInfo.page_wr_mode === 'E') { //에디터페이지
                    const pageData = {page_cd : pageInfo.page_cd}
                    if(pageInfo.page_status === 'C'){ //점검완료 페이지
                        const pdfFileUrl = `/page/timestamp/${pageInfo.page_cd}`;
                        pdfRef.current.pdfView(pdfFileUrl);
                    } else { //작성, 반려, 점검 페이지
                        const response = await commonApiGET('/page/editor/info', pageData);
                        const editContent = Base64.decode(response.edit_content ?? "");
                        let mode = '';
                        if(pageInfo.page_status === 'A'){
                            mode = 'view'  //점검중 페이지 VIEW 모드
                        } else {
                            mode = 'edit'
                        }
                        setEditorId('cylEditorPage');
                        setEditorMode(mode);
                    }
                } else if(pageInfo.page_wr_mode === 'F') { //파일등록 페이지
                    /*TODO 점검완료 페이지 출력 추가*/
                    if(files && files.length > 0 && files[0].pdf_seq > 0){
                        const pdfFileUrl = `/page/pdf/${files[0].pdf_seq}/page`;
                        pdfRef.current.pdfView(pdfFileUrl);
                    } else {
                        pdfRef.current.pdfView();
                    }
                } else if (pageInfo.page_wr_mode === 'O') { //웹오피스 페이지
                    if(pageInfo.page_status === 'W' || pageInfo.page_status === 'R'){
                        if(files && files.length > 0){
                            officeRef.current.officeView(files[0]);
                        } else {
                            officeRef.current.officeView();
                        }
                    } else if (pageInfo.page_status === 'A') {
                        if(files && files.length > 0 && files[0].pdf_seq > 0) {
                            const pdfFileUrl = `/page/pdf/${files[0].pdf_seq}/office`;
                            pdfRef.current.pdfView(pdfFileUrl);
                        } else {
                            pdfRef.current.pdfView();
                        }
                    } else if (pageInfo.page_status === 'C') {
                        if(files && files.length > 0 && files[0].pdf_seq > 0) {
                            const pdfFileUrl = `/page/timestamp/${pageInfo.page_cd}`;
                            pdfRef.current.pdfView(pdfFileUrl);
                        } else {
                            pdfRef.current.pdfView();
                        }
                    }
                }
            }
        } catch (error) {
            console.error("!!!!! ERROR EDIT SELECT !!!!! ", error);
        }
    }

    //페이지 추가
    const pageSave = async (actionType) => {
        const isValid = await formA.trigger(); // formA 필드 유효성 검사
        if (isValid) {
            //추가 및 수정에 따른 post 파라미터 추가
            const formData = formA.getValues(); // formA 필드 데이터
            let pageFormData = {};
            let url = '';
            if(actionType === 'add'){
                url = '/page/save';
                pageFormData = {
                ...formData,
                    note_cd : detail.note_cd
                }
            } else if (actionType === 'update'){
                url = '/page/modify'
                pageFormData = {
                    ...formData,
                    page_cd : pageInfo.page_cd
                }
            }
            try {
                showLoading();
                const response = await commonApiPOST(url, pageFormData);
                const data = response.data;
                if (data.result) {
                    if(addPageType === 'F' && actionType === 'add'){
                        const fileResult = await fileRef.current.handleUpload(data.page_cd);
                        if(fileResult){
                            alert(data.message);
                        } else {
                            alert("파일이 업로드되지 않았습니다.");
                        }
                    } else {
                        alert(data.message);
                    }
                    formA.reset();
                    setAddPageType(); // 페이지 타입(에디터/파일) 큐 초기화
                    setPageModalToggle(false); //모달 close
                    setPageModalOption({actionType: ''}); //모달 Option 초기화
                    getPageList();
                } else {
                    alert(data.message);
                }
                hideLoading();
            } catch (error) {
                console.error("!!!!! ERROR PROJECT SAVE !!!!! ", error);
                hideLoading();
            }
        } else {
            console.log("유효성 실패");
        }
    }

    //페이지 삭제
    const pageDelete = async (page_cd) => {
            const pageData = {page_cd : page_cd};
            try {
                const response = await commonApiPOST('/page/delete', pageData);
                const data = response.data;
                if (data.result) {
                    alert(data.message);
                    getPageList();
                } else {
                    alert(data.message);
                }
            } catch (error) {
                console.error("!!!!! ERROR PROJECT SAVE !!!!! ", error);
            }
    }

    //파일 추가
    const addFile = async (page_cd) => {
        try{
            showLoading();
            const fileResult = await fileRef.current.handleUpload(page_cd);
            hideLoading();
            if(fileResult){
                pageSelect(pageInfo);
                formFileUpload.reset();
                setFileModalToggle(false);
            } else {
                alert("파일이 업로드되지 않았습니다.");
            }
        } catch (error) {
            hideLoading();
            console.error("!!!!! ERROR FILE UPLOAD !!!!! ", error);
        }
    }

    //파일 삭제
    const deleteFile = async (file_seq) => {
        const fileData = {file_seq : file_seq, file_ty : 'page'};
        try {
            const response = await commonApiPOST('/page/file/delete', fileData);
            const data = response.data;
            if (data.result) {
                setFiles(data => data.filter(data => data.file_seq !== file_seq));
                alert(data.message);
            } else {
                alert(data.message);
            }
        } catch (error) {
            console.error("!!!!! ERROR PROJECT SAVE !!!!! ", error);
        }
    }

    //원본파일 다운로드
    const downloadFile = async (key) => {
        await commonApiGETFileDownload(`/page/file/download/${key}`);
    }
    
    //시점인증완료 파일 다운로드
    const downloadTimestampFile = async (key,file_ty) => {
        /*TODO 점검완료, 시점인증 여부에 따라 다운로드 파일 변경필요*/
        await commonApiGETFileDownload(`/page/timestamp/${pageInfo.page_cd}`);
    }

    //에디터 저장
    const editorSave = async (e) => {
        e.preventDefault();
        let pageContent = '';

        if(pageInfo.page_wr_mode === 'A') {
            if (!editorRef.current || !editorRef.current.editor) {
                alert('에디터가 아직 준비되지 않았습니다. 잠시 후 다시 시도해주세요.');
                return;
            }
            const htmlContent = editorRef.current.editor.getHTML();
            console.log('htmlContent', htmlContent);
            pageContent = `
                <!DOCTYPE html>
                <html>
                <head>
                    <title></title>
                    <meta charset="utf-8">
                </head>
                <body>`+ htmlContent +`
                </body>
                </html>`;
        } else if(pageInfo.page_wr_mode === 'E') {
            //전역상태에서 가져오기
            pageContent = window.RAONKEDITOR.GetHtmlContents({
                type: 'htmlex'
            }, 'cylEditorPage');
        }
    
        const pageData = {page_cd : pageInfo.page_cd, edit_content: Base64.encode(pageContent)};
        try {
            const response = await commonApiPOST('/page/editor/save', pageData);
            const data = response.data;
            if (data.result) {
                alert(data.message);
            } else {
                alert(data.message);
            }
        } catch (error) {
            console.error("!!!!! ERROR PROJECT SAVE !!!!! ", error);
        }
    }

    //에디터 저장이력 조회
    const pageSaveHist = () => {
        const view = 'PageSaveHist';
        const settings = {width : 900, height : 700, center : 1, resizable : 0};
        //팝업창 전송 데이터 페이지별 설정
        const postData = {
            page_cd: pageInfo.page_cd
        };

        const winObj = aiPopup.open(view, settings,function(popData) {
            if(popData.apply === 'Y'){
                editorRef.current.editor.commands.setContent(popData.editContent, true);
            }
        }, 'PageSaveHist', postData);
    }

    //pdf 미리보기
    const pagePdfPreview = () => {
        const view = 'PdfPreview';
        const settings = {width : 900, height : 700, center : 1, resizable : 0};
        //팝업창 전송 데이터 페이지별 설정
        const postData = {
            page_cd: pageInfo.page_cd
        };

        const winObj = aiPopup.open(view, settings,false, 'PdfPreview', postData);
    }

    //페이지 점검버튼 이벤트
    const pageConfirm = async () => {
        try {
            showLoading();
            const response = await commonApiGET('/page/cover');
            hideLoading();
            setPageCheckModalToggle(true);
            if(response.total > 0){
                setCovers(response.list);
            } else {
                setCovers([]);
            }
        } catch (error) {
            hideLoading();
            setPageCheckModalToggle(false);
            console.error("!!!!! ERROR COVER LIST !!!!! ", error);
        }
    }

    //페이지 점검 요청
    const approvalReq = async (e) => {
        const isValid = await formCheckReq.trigger(); // formCheckReq 필드 유효성 검사
        if (isValid) {
            const formData = formCheckReq.getValues(); // formCheckReq 필드 데이터
            const pageData = {
                ...formData,
                page_cd: pageInfo.page_cd,
                pjt_owner: detail.pjt_owner,
                page_wr_mode: pageInfo.page_wr_mode
            };
            try {
                showLoading();
                const response = await commonApiPOST('/check/request', pageData);
                const data = response.data;
                hideLoading();
                if (data.result) {
                    alert(data.message);
                    setPageCheckModalToggle(false);
                    getPageList();
                } else {
                    alert(data.message);
                }
            } catch (error) {
                hideLoading();
                console.error("!!!!! ERROR PAGE CHECK !!!!! ", error);
            }
        } else {
            console.log("유효성 실패");
        }
    }

    //페이지 회수버튼 이벤트
    const pageReturn = async () => {
        var options = {icon: 'info',
            title: '페이지 회수',
            text: '해당 페이지를 회수하시겠습니까?',
        };
        Dialog.confirm(options,async function() {
            try {
                showLoading();
                const pageData = {page_cd : pageInfo.page_cd};
                const response = await commonApiPOST('/check/return', pageData);
                const data = response.data;
                hideLoading();
                if (data.result) {
                    alert(data.message);
                    getPageList();
                } else {
                    alert(data.message);
                }
            } catch (error) {
                hideLoading();
                console.error("!!!!! ERROR CHECK RETURN !!!!! ", error);
            }
        });
    }

    //페이지 리스트 출력
    useEffect((e)=>{
        getPageList();
    }, []);

    //content 출력
    useEffect((e)=>{
        pageView();
    }, [pageInfo, files]);

    //pageModal FORM 초기값 세팅
    useEffect(() => {
        if (pageModalOption.actionType === 'add') {
            formA.reset({ page_nm: '' }); // 추가 모드 페이지명 빈 값으로 세팅
        } else if (pageModalOption.actionType === 'update') {
            formA.reset({ page_nm: pageInfo.page_nm}); // 수정 모드 페이지명 기존 값으로 세팅
            formA.setValue('page_wr_mode', pageInfo.page_wr_mode ); // 수정 모드 페이지명 기존 값으로 세팅
        }
    }, [pageModalOption.actionType, pageInfo.page_nm]);

    return (
        <div className="content-body content-body-notepage">
            {/*페이지 기본상세정보*/}
            <div className={`content-inner-body slide-box ${pageDetailOpen ? 'open' : ''}`}>
                <div className="content-inner-area">
                <table className="board_view_area">
                    <colgroup>
                        <col width={"13%"} />
                        <col width={"37%"} />
                        <col width={"13%"} />
                        <col width={"37%"} />
                    </colgroup>
                    <tbody>
                        <tr>
                            <th>연구과제번호</th>
                            <td>
                                <input type="text" value={detail.pjt_id} className="input-none" readOnly={true} />
                            </td>
                            <th>연구과제명</th>
                            <td>
                                <input type="text" value={detail.pjt_nm} className="input-none" readOnly={true} />
                            </td>
                        </tr>
                        <tr>
                            <th>노트명</th>
                            <td>
                                <input type="text" value={detail.note_nm} className="input-none" readOnly={true} />
                            </td>
                            <th>페이지명</th>
                            <td>
                                <input type="text" value={pageInfo.page_nm} className="input-none" readOnly={true} />
                            </td>
                        </tr>
                        <tr>
                            <th>페이지 작성방법</th>
                            <td>
                                <input type="text" value={
                                    pageInfo.page_wr_mode === 'F' ? "파일" :
                                    pageInfo.page_wr_mode === 'E' ? "에디터" :
                                    pageInfo.page_wr_mode === 'O' ? "웹오피스" :
                                    pageInfo.page_wr_mode === 'A' ? "AI 작성" : ""
                                } className="input-none" readOnly={true} />
                            </td>
                            <th>페이지 생성일시</th>
                            <td>
                                <input type="text" value={pageInfo.display_create_dt} className="input-none" readOnly={true} />
                            </td>
                        </tr>
                        {pageInfo.page_status === 'C' &&
                            <tr>
                                <th>PDF 파일 다운로드</th>
                                <td colSpan="3">
                                    <a className="mr5" onClick={() => downloadTimestampFile(pageInfo.pdf_seq,'editor')}><FontAwesomeIcon icon={faDownload} />{pageInfo.page_nm}.pdf</a>
                                    <a onClick={() => pdfRef.current.pdfView(`/page/timestamp/${pageInfo.page_cd}`)}><FontAwesomeIcon icon={faMagnifyingGlass} /></a>
                                </td>
                            </tr>
                        }
                        {(pageInfo.page_wr_mode === 'F' || pageInfo.page_wr_mode === 'O') &&
                            <tr>
                                <th>업로드 목록{pageInfo.page_status === 'W' && pageInfo.page_wr_mode === 'F' && <button className="btn btn-default btn-small" onClick={() => setFileModalToggle(true)} style={{ marginLeft: '10px' }}>파일추가</button>}</th>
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
                                            <th className="cyl-thead-th" style={{width:"10%"}}>
                                                <span style={{ marginLeft: "5px" }}>생성일자</span>
                                            </th>
                                            {pageInfo.page_wr_mode === 'F' ?
                                                <th className="cyl-thead-th"  style={{width:"15%"}}>
                                                    <span style={{ marginLeft: "5px" }}>다운로드/보기</span>
                                                </th> :
                                             pageInfo.page_wr_mode === 'O' &&
                                                 <th className="cyl-thead-th"  style={{width:"15%"}}>
                                                     <span style={{ marginLeft: "5px" }}>다운로드</span>
                                                 </th>
                                            }
                                            {pageInfo.page_status === 'W' && pageInfo.page_wr_mode === 'F' &&
                                                <th className="cyl-thead-th" style={{width:"10%"}}>
                                                    <span style={{ marginLeft: "5px" }}>삭제</span>
                                                </th>
                                            }
                                        </tr>
                                        </thead>
                                        <tbody>
                                        {files && files.map((file, index) => (
                                            <tr key={index}>
                                                <td>{file.file_org_nm}</td>
                                                <td style={{textAlign:"center"}}>{(file.file_size / 1024).toFixed(1)} KB</td>
                                                <td style={{textAlign:"center"}}>{file.create_dttm_str}</td>
                                                <td style={{textAlign:"center"}}>
                                                    <button onClick={() => downloadFile(file.file_seq)}>
                                                        <FontAwesomeIcon icon={faDownload} />
                                                    </button>
                                                    {pageInfo.page_wr_mode === 'F' &&
                                                        <button
                                                            onClick={() => pdfRef.current.pdfView(`/page/pdf/${file.pdf_seq}/page`)}
                                                            style={{marginLeft: '10px'}}>
                                                            <FontAwesomeIcon icon={faMagnifyingGlass}/>
                                                        </button>
                                                    }
                                                </td>
                                                {pageInfo.page_status === 'W' && pageInfo.page_wr_mode === 'F' &&
                                                    <td style={{textAlign:"center"}}>
                                                        <button onClick={() => deleteFile(file.file_seq)} style={{ marginLeft: '10px' }}>
                                                            <FontAwesomeIcon icon={faTrash} />
                                                        </button>
                                                    </td>
                                                }
                                            </tr>
                                        ))}
                                        </tbody>
                                    </table>
                                </td>

                                <Modal
                                    isOpen={fileModalToggle}
                                    onClose={() => setFileModalToggle(false)}
                                    header={<div className="modal-header-title">파일 업로드</div>}
                                    body={
                                        <form className="formFileUpload">
                                            <div className="enter-index">
                                                <div className="enter-index-row eir28">
                                                    {pageInfo.page_wr_mode === 'F' && <FileDrop option={fileOption} ref={fileRef}/>}
                                                </div>
                                            </div>
                                        </form>
                                    }
                                    footer={
                                        <div className="btn-area btn_area_right">
                                            <button className="btn btn-default btn-primary btn-add" onClick={() => addFile(pageInfo.page_cd)}>등록</button>
                                            <button className="btn btn-default btn-cancle" onClick={() => setFileModalToggle(false)}>취소</button>
                                        </div>
                                    }
                                />
                            </tr>
                        }
                    </tbody>
                </table>

                </div>
            </div>
            <div className="btn_area btn_area_center">
                <div className="btn_area_left">
                    <button className="btn btn-default" onClick={() => pageDetailToggle()}>{pageDetailOpen ? <FontAwesomeIcon icon={faAngleUp} /> : <FontAwesomeIcon icon={faAngleDown} />}</button>
                </div>
                <div className="btn_area_center">
                    {(pageInfo.page_wr_mode === 'E' || pageInfo.page_wr_mode === 'A') && (pageInfo.page_status === 'W' || pageInfo.page_status === 'R') && <button className="btn btn-default btn-save" onClick={editorSave}>에디터저장</button>}
                    {(pageInfo.page_status === 'W' || pageInfo.page_status === 'R') && <button className="btn btn-default btn-request" onClick={() => pageConfirm()}>페이지점검</button>}
                    {(pageInfo.page_wr_mode === 'E' && (pageInfo.page_status === 'W' || pageInfo.page_status === 'R')) && <button className="btn btn-default btn-savehist" onClick={() => pageSaveHist()}>저장이력 조회</button>}
                    {(pageInfo.page_status === 'W' || pageInfo.page_status === 'R') && <button className="btn btn-default btn-preview" onClick={() => pagePdfPreview()}>PDF미리보기</button>}
                    {(pageInfo.page_status === 'A') && <button className="btn btn-default btn-return" onClick={() => pageReturn()}>회수</button>}
                </div>
                <div className="btn_area_right">
                    <Link to="/note"><button className="btn btn-default">목록</button></Link>
                </div>
            </div>

            <div className="page">
                <div className="page-detail">
                    {/*좌측 페이지 리스트*/}
                    <div className="page-list">
                        <div className="page-btn">
                            <button className="btn btn-default btn-primary btn-add mr5"
                                    onClick={() => {setPageModalToggle(true);
                                                    setPageModalOption({actionType:'add'});
                                    }}>페이지추가</button>
                            {pageInfo.page_cd != '' && <button className="btn btn-default btn-update"
                                                               onClick={() => {
                                                                   if(pageInfo.page_status === 'W') {
                                                                       setPageModalToggle(true);
                                                                       setPageModalOption({actionType: 'update'});
                                                                   } else {
                                                                       Dialog.alert({icon: 'info', title: '', text: '작성중 페이지 외 수정할 수 없습니다.'});
                                                                   }
                                                               }}>페이지수정</button>}
                        </div>
                        {renderPage(pageList)}
                    </div>
                    {/*페이지 상세내용 에디터 or 파일*/}
                    <div className="page-content">
                            {Object.keys(editorOption).length > 0 && pageInfo.page_cd != '' && pageInfo.page_wr_mode === 'E' && pageInfo.page_status != 'C'
                                ?  <div className="page-a4-view">
                                        <Editor option={editorOption}/>
                                    </div> :
                             Object.keys(editorOption).length > 0 && pageInfo.page_cd != '' && pageInfo.page_wr_mode === 'A' && pageInfo.page_status != 'C'
                                ? <NotionEditor pageInfo={pageInfo} ref={editorRef} room="my-document-room" placeholder="Start writing..." /> :
                             pageInfo.page_cd != '' && (pageInfo.page_wr_mode === 'F' || (pageInfo.page_wr_mode === 'E' && pageInfo.page_status === 'C') || (pageInfo.page_wr_mode === 'A' && pageInfo.page_status === 'C')) || (pageInfo.page_wr_mode === 'O' && (pageInfo.page_status === 'C' || pageInfo.page_status === 'A'))
                                ? <div className="page-view">
                                    <PdfView ref={pdfRef}/>
                                  </div> :
                             pageInfo.page_cd != '' && (pageInfo.page_wr_mode === 'O' && (pageInfo.page_status === 'W' || pageInfo.page_status === 'R'))
                                ? <div className="page-view">
                                    <OfficeView ref={officeRef}/>
                                 </div> :
                             Object.keys(editorOption).length > 0 && pageInfo.page_cd === ''
                                ? <div className="page-a4-view">
                                     <Editor option={editorOption}/>
                                  </div> : ""}

                    </div>
                    {/*페이지 추가 모달*/}
                    <Modal
                        isOpen={pageModalToggle}
                        onClose={() => setPageModalToggle(false)}
                        header={<div className="modal-header-title">{pageModalOption.actionType === 'add'? '페이지 추가':'페이지 수정'}</div>}
                        body={
                            <form className="formA">
                                <div className="content-inner-body">
                                    <table className="board_view_area">
                                        <colgroup>
                                            <col width={"13%"} />
                                            <col width={"*"} />
                                        </colgroup>
                                        <tbody>
                                            <tr>
                                                <th>페이지명</th>
                                                <td>
                                                    <input type="text" name="page_nm" className="enter-index-input" {...formA.register("page_nm", validationRules.page_nm)}/>
                                                    <FormErrorMessage error={formA.formState.errors.page_nm} />
                                                </td>
                                            </tr>
                                            <tr>
                                                <th>작성방법</th>
                                                <td>
                                                    <label>
                                                        {pageModalOption.actionType === 'add'
                                                            ?<input type="radio" name="page_wr_mode" value="F" {...formA.register('page_wr_mode', validationRules.page_wr_mode)} onChange={(e) => setAddPageType(e.target.value)} checked={addPageType === "F"}/>
                                                            :<input type="radio" name="page_wr_mode" value="F" {...formA.register('page_wr_mode', validationRules.page_wr_mode)} onClick={(e) => e.preventDefault()}/>}
                                                        <span>파일</span>
                                                    </label>
                                                    <label>
                                                        {pageModalOption.actionType === 'add'
                                                            ?<input type="radio" name="page_wr_mode" value="E" {...formA.register('page_wr_mode', validationRules.page_wr_mode)} onChange={(e) => setAddPageType(e.target.value)} checked={addPageType === "E"}/>
                                                            :<input type="radio" name="page_wr_mode" value="E" {...formA.register('page_wr_mode', validationRules.page_wr_mode)} onClick={(e) => e.preventDefault()}/>}
                                                        <span>에디터</span>
                                                    </label>
                                                    <label>
                                                        {pageModalOption.actionType === 'add'
                                                            ?<input type="radio" name="page_wr_mode" value="O" {...formA.register('page_wr_mode', validationRules.page_wr_mode)} onChange={(e) => setAddPageType(e.target.value)} checked={addPageType === "O"}/>
                                                            :<input type="radio" name="page_wr_mode" value="O" {...formA.register('page_wr_mode', validationRules.page_wr_mode)} onClick={(e) => e.preventDefault()}/>}
                                                        <span>웹오피스</span>
                                                    </label>
                                                    <label>
                                                        {pageModalOption.actionType === 'add'
                                                            ?<input type="radio" name="page_wr_mode" value="A" {...formA.register('page_wr_mode', validationRules.page_wr_mode)} onChange={(e) => setAddPageType(e.target.value)} checked={addPageType === "A"}/>
                                                            :<input type="radio" name="page_wr_mode" value="A" {...formA.register('page_wr_mode', validationRules.page_wr_mode)} onClick={(e) => e.preventDefault()}/>}
                                                        <span>AI 작성</span>
                                                    </label>
                                                    {pageModalOption.actionType === 'add' && <FormErrorMessage error={formA.formState.errors.page_wr_mode} />}
                                                    {pageModalOption.actionType === 'add' && addPageType === 'F' ? <FileDrop option={fileOption} ref={fileRef}/> : ''}
                                                </td>
                                            </tr>
                                            {pageModalOption.actionType === 'add' && addPageType === 'O' &&
                                            <tr>
                                                <th>파일형식</th>
                                                <td>
                                                    <label>
                                                        <input type="radio" name="office_ty"
                                                               value="excel" {...formA.register('office_ty')}/>
                                                        <span>xlsx</span>
                                                    </label>
                                                    <label>
                                                        <input type="radio" name="office_ty"
                                                               value="docx" {...formA.register('office_ty')}/>
                                                        <span>docx</span>
                                                    </label>
                                                    <label>
                                                        <input type="radio" name="office_ty"
                                                               value="pptx" {...formA.register('office_ty')}/>
                                                        <span>pptx</span>
                                                    </label>
                                                </td>
                                            </tr>
                                            }
                                        </tbody>
                                    </table>
                                </div>
                            </form>
                        }
                        footer={
                            <div className="btn-area btn_area_right">
                                {pageModalOption && pageModalOption.actionType === 'add'
                                    ?<button className="btn btn-default btn-primary btn-add" onClick={() => pageSave('add')}>등록</button>
                                    :<button className="btn btn-default btn-primary btn-update" onClick={() => pageSave('update')}>수정</button>}
                                <button className="btn btn-default btn-cancle"
                                        onClick={() => {setPageModalToggle(false);
                                            setPageModalOption({actionType: ''});}}>취소</button>
                            </div>
                        }
                    />

                    {/*페이지점검 모달*/}
                    <Modal
                        isOpen={pageCheckModalToggle}
                        onClose={() => setPageCheckModalToggle(false)}
                        header={<div className="modal-header-title">점검요청</div>}
                        body={
                            <form className="formPageCheck">
                                <div className="content-inner-body">
                                    <table className="board_view_area">
                                        <colgroup>
                                            <col width={"13%"} />
                                            <col width={"*"} />
                                        </colgroup>
                                        <tbody>
                                            <tr>
                                                <th>점검자</th>
                                                <td>
                                                    <input type="text" name="pjt_owner_nm" className="enter-index-input input-none" value={detail.pjt_owner_nm} readOnly={true}/>
                                                    <input type="hidden" name="pjt_owner" className="enter-index-input input-none" value={detail.pjt_owner}/>
                                                    <FormErrorMessage error={formCheckReq.formState.errors.pjt_owner} />
                                                </td>
                                            </tr>
                                            <tr>
                                                <th>표지 선택</th>
                                                <td>
                                                    <label>
                                                        <input type="radio" name="cover_seq"
                                                               value="" {...formCheckReq.register('cover_seq',validationRules.cover_seq)}/>
                                                        <span>표지 미사용</span>
                                                    </label>
                                                    {covers && covers.map((cover, index) => (
                                                        <label key={index}>
                                                            <input type="radio" name="cover_seq"
                                                                   value={cover.cover_seq} {...formCheckReq.register('cover_seq', validationRules.cover_seq)}/>
                                                            <span>{cover.cover_nm}</span>
                                                        </label>
                                                    ))}
                                                    <FormErrorMessage error={formCheckReq.formState.errors.cover_seq} />
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </form>
                        }
                        footer={
                            <div className="btn-area btn_area_right">
                                <button className="btn btn-default btn-primary btn-add"
                                        onClick={() => approvalReq()}>점검요청</button>
                                <button className="btn btn-default btn-cancle"
                                        onClick={() => {setPageCheckModalToggle(false);}}>취소</button>
                            </div>
                        }
                    />
                </div>
            </div>
        </div>
    )
}

export default NoteDetail;