import React, {useEffect, useRef, useState} from "react";
import {useNavigate} from "react-router";
import {commonApiGET, commonApiPOST} from "../../api/commonApi";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faUndo} from "@fortawesome/free-solid-svg-icons";
import Table from "../../component/Table";
import Modal from "../../component/Modal";
import {Dialog} from "../../component/Dialog";
import {useForm} from "react-hook-form";

const Check = () => {
    //테이블 option
    const [apprReqCheckedRow, setApprReqCheckedRow] = useState([]);

    //반려 모달 설정
    const [refuseModalToggle, setRefuseModalToggle] = useState(false);
    const formPageRefuse = useForm({mode: "onChange"});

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

    // 테이블 이벤트
    const onApprReqCheckBoxChange = (checkedRows) => {
        setApprReqCheckedRow(checkedRows);
    }

    const navigate = useNavigate();

    const checkDetail = (pageInfo) => {
        navigate('/check/detail',{ state: pageInfo })
    }

    //점검승인
    const approvalPage = async () => {
        if(apprReqCheckedRow.length > 0) {
            var options = {icon: 'warning',
                title: '페이지 점검 승인',
                text: '해당 페이지를 점검 승인하시겠습니까?',
            };
            Dialog.confirm(options,async function() {
                const checkedCd =  apprReqCheckedRow.map(item => item.page_cd);
                const pageData = {page_cd_list : checkedCd};
                try {
                    const response = await commonApiPOST('/check/approval', pageData);
                    const data = response.data;
                    if (data.result) {
                        alert(data.message);
                        refreshList();
                    } else {
                        alert(data.message);
                    }
                } catch (error) {
                    console.error("!!!!! ERROR PAGE CHECK !!!!! ", error);
                }
            });
        } else {
            var options = {
                icon: 'info',
                title: '알림',
                text: '대상을 선택하시기 바랍니다.',
            }
            Dialog.alert(options);
        }
    }

    //점검반려
    const refusePage = async () => {
        const isValid = await formPageRefuse.trigger(); // formA 필드 유효성 검사
        if (isValid) {
            const formData = formPageRefuse.getValues(); // formA 필드 데이터
            const checkedCd = apprReqCheckedRow.map(item => item.page_cd);
            const pageData = {...formData, page_cd_list: checkedCd};
            try {
                const response = await commonApiPOST('/check/refuse', pageData);
                const data = response.data;
                if (data.result) {
                    alert(data.message);
                    setRefuseModalToggle(false);
                    refreshList();
                } else {
                    alert(data.message);
                }
            } catch (error) {
                console.error("!!!!! ERROR PAGE CHECK !!!!! ", error);
            }
        } else {
            console.log("유효성 실패")
        }
    }

    const tableOption = {
        name:"점검 요청받은목록",           //테이블 제목
        id:"note",                //테이블 ID
        enableCheckBox : true,      // 행 선택 checkbox 사용여부
        checkBoxChangeEvent : onApprReqCheckBoxChange,
        enableHeaderSort : true,    // 테이블 정렬 사용여부
        enablePaging : true,        // 테이블 페이징 사용여부
        pagingOption : {sizeSelect:{useAll:false,begin:10,end:50,size:10},pagingSize:5},          // 페이징 설정
        headers:[   // TODO - 헤더 묶음 기능(colspan, rowspan)
            {col:"no", title:"No.", width:"5%", sort:false, align:"center"},
            {col:"pjt_id",title:"연구과제번호", width:"20%", sort:true},
            {col:"pjt_nm",title:"연구과제명", width:"20%", sort:true},
            {col:"note_nm",title:"노트명", width:"30%", sort:true},
            {col:"page_nm",title:"페이지명", width:"30%", sort:true},
            {col:"page_owner_nm",title:"작성자", width:"10%", sort:true},
            {col:"display_request_dt",title:"요청일자", width:"15%", sort:true}
        ],
        apiUrl:"/check/req/list",         // 목록조회 URL
        colEventFn: [             // TODO - 열 이벤트 설정 => 상세보기 기능
            {col:'page_nm', fn:checkDetail}
        ],
        topButtons: [<button className="top-btn btn_type3" onClick={approvalPage}>승인</button>,
            <button className="top-btn btn_type2"
                    onClick={() => {if(apprReqCheckedRow.length > 0) {
                        setRefuseModalToggle(true);
                    } else {
                        var options = {
                            icon: 'info',
                            title: '알림',
                            text: '대상을 선택하시기 바랍니다.',
                        }
                        Dialog.alert(options);
                    }}}>반려</button>]
        // TODO - 검색영역 설정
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
                <div className="btn_area">
                    <div className="btn_area_left">
                        <button className="btn btn-default btn-primary" onClick={() => {navigate("/check/");}}>점검 요청받은목록</button>
                        <button className="btn btn-default" onClick={() => {navigate("/checkApprHist/");}}>점검 승인이력</button>
                        <button className="btn btn-default" onClick={() => {navigate("/checkReqHist/");}}>점검 요청이력</button>
                        <button className="btn btn-default" onClick={() => {navigate("/checkHist/");}}>점검 완료이력</button>
                    </div>
                    <div className="btn_area_right">
                        <button className="btn btn-default btn-search mr10" onClick={checkSearch}>검색</button>
                        <button className="btn btn-default btn-reset" title="초기화" onClick={SearchReset}><FontAwesomeIcon icon={faUndo} /></button>
                    </div>
                </div>
            </div>
            <Table option={tableOption} searchOption={searchIndex} refreshTokken={tableRefresh}/>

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

export default Check;