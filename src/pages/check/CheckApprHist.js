import React, {useState} from "react";
import Table from "../../component/Table";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faUndo} from "@fortawesome/free-solid-svg-icons";
import {Dialog} from "../../component/Dialog";
import {useNavigate} from "react-router";
import Modal from "../../component/Modal";

const CheckApprHist = () => {
    const navigate = useNavigate();
    const [selectedNotePage, setSelectedNotePage] = useState(null);

    // 검색 영역
    const [searchIndex, setSearchIndex] = useState({});
    const searchHandle = (e) => {
        const {name, value} = e.target;
        setSearchIndex(prevIndex => ({
            ...prevIndex,
            [name]:value
        }));
        console.log(searchIndex)
    }

    // 목록조회
    const [tableRefresh, setTableRefresh] = useState(false);
    const refreshList = () => {
        const flag = tableRefresh;
        setTableRefresh(!flag);
    }

    // 검색 버튼 클릭
    const checkSearch = (e) => {
        e.preventDefault();
        refreshList();
    }

    // 검색 초기화 버튼 클릭
    const SearchReset = (e) => {
        e.preventDefault();
        setSearchIndex({});
        refreshList();
    }

    //페이지 상세
    const checkDetail = (pageInfo) => {
        navigate('/check/detail',{ state: pageInfo })
    }

    //모달 설정
    const [refuseModalToggle, setRefuseModalToggle] = useState(false); // 반려사유

    // 공람 반려 사유 모달
    const refuseDesc = (note) => {
        if (note.page_status === 'R') {
            setSelectedNotePage(note);
            setRefuseModalToggle(true);
        }
    }

    const tableOption = {
        name:"점검 승인이력",           //테이블 제목
        id:"checkApprHist",                //테이블 ID
        enableCheckBox : false,      // 행 선택 checkbox 사용여부
        enableHeaderSort : true,    // 테이블 정렬 사용여부
        enablePaging : true,        // 테이블 페이징 사용여부
        pagingOption : {sizeSelect:{useAll:false,begin:10,end:50,size:10},pagingSize:5},          // 페이징 설정
        headers:[
            {col:"no", title:"No.", width:"4%", sort:false, align:"center"},
            {col:"pjt_id", title:"연구과제번호", width:"10%", sort:true},
            {col:"pjt_nm", title:"연구과제명", width:"15%", sort:true},
            {col:"note_nm", title:"노트명", width:"13%", sort:true},
            {col:"page_nm", title:"페이지명", width:"13%", sort:true},
            {col:"page_owner", title:"기록자", width:"5%", sort:true},
            {col:"display_request_dt", title:"요청일시", width:"6%", sort:true},
            {col:"request_mngt_nm", title:"요청자", width:"4%", sort:true},
            {col:"check_mngt_nm", title:"점검자", width:"4%", sort:true},
            {col:"display_check_dt", title:"처리일시", width:"6", sort:true},
            {col:"check_execution_mngt_nm", title:"처리자", width:"4%", sort:true},
            {col:"display_page_status", title:"점검상태", width:"6%", sort:true}
        ],
        apiUrl:"/check/appr/hist",         // 목록조회 URL
        colEventFn: [             // TODO - 열 이벤트 설정 => 상세보기 기능
            {col:'page_nm', fn:checkDetail},
            {col:'display_page_status', fn:refuseDesc},
        ],
        // TODO - 검색영역 설정
    }
    
    return (
        <div className="content-body">
            <div className="search-area">
                <div className="search-index">
                    <div className="search-index-row">
                        <span>연구과제번호</span>
                        <input type="text" name="pjt_id" value={searchIndex.pjt_id === undefined ? "" : searchIndex.pjt_id} onChange={searchHandle}/>
                    </div>
                    <div className="search-index-row">
                        <span>연구과제명</span>
                        <input type="text" name="pjt_nm" value={searchIndex.pjt_nm === undefined ? "" : searchIndex.pjt_nm} onChange={searchHandle}/>
                    </div>
                    <div className="search-index-row">
                        <span>노트명</span>
                        <input type="text" name="note_nm" value={searchIndex.note_nm === undefined ? "" : searchIndex.note_nm} onChange={searchHandle}/>
                    </div>
                    <div className="search-index-row">
                        <span>페이지명</span>
                        <input type="text" name="page_nm" value={searchIndex.page_nm === undefined ? "" : searchIndex.page_nm} onChange={searchHandle}/>
                    </div>
                </div>
                <div className="search-btn">
                    <button className="btn btn-default btn-search mr10" onClick={checkSearch}>검색</button>
                    <button className="btn btn-default btn-reset" title="초기화" onClick={SearchReset}><FontAwesomeIcon icon={faUndo} /></button>
                </div>
                <div className="btn-area">
                    <button className="btn btn-default" onClick={() => {navigate("/check/");}}>점검 요청받은목록</button>
                    <button className="btn btn-default btn-primary" onClick={() => {navigate("/checkApprHist/");}}>점검 승인이력</button>
                    <button className="btn btn-default" onClick={() => {navigate("/checkReqHist/");}}>점검 요청이력</button>
                    <button className="btn btn-default" onClick={() => {navigate("/checkHist/");}}>점검 완료이력</button>
                </div>
            </div>
            <Table option={tableOption} searchOption={searchIndex} refreshTokken={tableRefresh}/>

            <Modal
                isOpen={refuseModalToggle}
                onClose={() => setRefuseModalToggle(false)}
                header={<div>반려사유</div>}
                body={
                    <form className="formPageRefuse">
                        <div className="enter-index">
                            <div className="enter-index-row eir28">
                                <span className="enter-index-col">반려내용</span>
                                <textarea className="enter-index-input" value = {selectedNotePage?.refuse_desc || ""} readOnly/>
                            </div>
                        </div>
                    </form>
                }
                footer={
                    <div className="btn-area">
                        <button className="btn btn-default btn-primary btn-refuse"onClick={() => setRefuseModalToggle(false)}>확인</button>
                    </div>
                }
            />

        </div>
    );
}

export default CheckApprHist;