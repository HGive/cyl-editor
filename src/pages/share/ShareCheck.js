import React, {useContext, useState} from "react";
import { useNavigate } from "react-router";
import { commonApiGET, commonApiPOST } from "../../api/commonApi";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUndo } from "@fortawesome/free-solid-svg-icons";
import Table from "../../component/Table";
import Modal from "../../component/Modal";
import { useForm } from "react-hook-form";
import AuthContext from "../../context/AuthContext";
import {Dialog} from "../../component/Dialog";
import DatePicker from "react-datepicker";
import FormErrorMessage, {validationRules} from "../../component/ValidationRules";

const ShareCheck = () => {
    const [searchIndex, setSearchIndex] = useState({});
    const [tableRefresh, setTableRefresh] = useState(false);
    const [selectedNotePage, setSelectedNotePage] = useState(null);
    const navigate = useNavigate();

    //테이블 option
    const [apprReqCheckedRow, setApprReqCheckedRow] = useState([]);

    //모달 설정
    const formPageRefuse = useForm({mode: "onChange"});
    const [refuseModalToggle, setRefuseModalToggle] = useState(false); // 반려사유

    const [reqDescModalToggle, setReqDescModalToggle] = useState(false); // 공람사유


    const refreshList = () => {
        setTableRefresh((prev) => !prev);
    };

    const searchHandle = (e) => {
        const { name, value } = e.target;
        setSearchIndex((prev) => ({ ...prev, [name]: value }));
    };

    const checkSearch = (e) => {
        e.preventDefault();
        refreshList();
    };

    const SearchReset = (e) => {
        e.preventDefault();
        setSearchIndex({});
        refreshList();
    };

    const openList = (e) => {
        e.preventDefault();
        navigate("/share/", { state: { refresh: true } });
    }

    const openReqPage = (e) => {
        e.preventDefault();
        navigate("/share/shareReq", { state: { refresh: true } });
    }
    const checkList = (e) => {
        e.preventDefault();
        navigate("/share/shareCheck", { state: { refresh: true } });
    }

    const shareHist = (e) => {
        e.preventDefault();
        navigate("/share/shareHist", { state: { refresh: true } });
    }

    const shareApprHist = (e) => {
        e.preventDefault();
        navigate("/share/shareApprHist", { state: { refresh: true } });
    }

    // 공람사유 모달
    const reqDesc = (note) => {
        setSelectedNotePage(note);
        setReqDescModalToggle(true);
    }

    // 테이블 이벤트
    const onApprReqCheckBoxChange = (checkedRows) => {
        setApprReqCheckedRow(checkedRows);
    }


    //공람승인
    const approvalPage = async () => {
        if(apprReqCheckedRow.length > 0) {
            const checkedCd =  apprReqCheckedRow.map(item => item.page_cd);
            const checkedSeq =  apprReqCheckedRow.map(item => item.check_seq);
            const reqMngtNo =  apprReqCheckedRow.map(item => item.request_mngt_no);
            const pageData = {page_cd_list : checkedCd, page_seq_list : checkedSeq, request_mngt_no_list:reqMngtNo};
            try {
                const response = await commonApiPOST('/share/approval', pageData);
                const data = response.data;
                if (data.result) {
                    alert(data.message);
                    refreshList();
                } else {
                    alert(data.message);
                }
            } catch (error) {
                console.error("!!!!! ERROR SHARE APPROVAL !!!!! ", error);
            }
        } else {
            var options = {
                icon: 'info',
                title: '알림',
                text: '대상을 선택하시기 바랍니다.',
            }
            Dialog.alert(options);
        }
    }

    //공람반려
    const refusePage = async () => {
        const isValid = await formPageRefuse.trigger(); // formA 필드 유효성 검사
        if (isValid) {
            const formData = formPageRefuse.getValues(); // formA 필드 데이터
            const checkedCd = apprReqCheckedRow.map(item => item.page_cd);
            const checkedSeq =  apprReqCheckedRow.map(item => item.check_seq);
            const reqMngtNo =  apprReqCheckedRow.map(item => item.request_mngt_no);
            const pageData = {...formData, page_cd_list: checkedCd, page_seq_list: checkedSeq, request_mngt_no_list:reqMngtNo};
            try {
                const response = await commonApiPOST('/share/refuse', pageData);
                const data = response.data;
                if (data.result) {
                    alert(data.message);
                    setRefuseModalToggle(false);
                    refreshList();
                } else {
                    alert(data.message);
                }
            } catch (error) {
                console.error("!!!!!  ERROR SHARE APPROVAL !!!!! ", error);
            }
        } else {
            console.log("유효성 실패")
        }
    }


    // 과제목록 테이블
    const tableOption = {
        name: "공람승인관리",
        id: "shareCheck",
        enableCheckBox: true,
        checkBoxChangeEvent : onApprReqCheckBoxChange,
        enableHeaderSort: true,
        enablePaging: true,
        pagingOption: { sizeSelect: { useAll: false, begin: 10, end: 50, size: 10 }, pagingSize: 5 },
        headers: [
            { col: "no", title: "No.", width: "2%", sort: false, align: "center" },
            { col: "pjt_nm", title: "연구과제명", width: "20%", sort: true },
            { col: "pjt_id", title: "연구과제번호", width: "15%", sort: true },
            { col: "note_nm", title: "노트명", width: "20%", sort: true },
            { col: "page_nm", title: "페이지명", width: "20%", sort: true },
            { col: "page_owner", title: "기록자", width: "5%", sort: true },
            { col: "request_mngt_nm", title: "요청자", width: "5%", sort: true },
            { col: "op_status", title: "처리상태", width: "5%", sort: true },
        ],
        colEventFn: [
                { col: "op_status", fn: reqDesc }
            ],

        apiUrl: "/share/req/list",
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
    };


    return (
        <div className="content-body">
            <div className="search-area">
                <div className="search-index">
                    <div className="search-index-row">
                        <span>연구과제번호</span>
                        <input
                            type="text"
                            name="pjt_id"
                            value={searchIndex.pjt_id || ""}
                            onChange={searchHandle}
                        />
                    </div>
                    <div className="search-index-row">
                        <span>연구과제명</span>
                        <input
                            type="text"
                            name="pjt_nm"
                            value={searchIndex.pjt_nm || ""}
                            onChange={searchHandle}
                        />
                    </div>
                    <div className="search-index-row">
                        <span>노트명</span>
                        <input
                            type="text"
                            name="note_nm"
                            value={searchIndex.note_nm || ""}
                            onChange={searchHandle}
                        />
                    </div>
                </div>
                <div className="search-btn">
                    <button className="btn btn-default btn-search mr10" onClick={checkSearch}>검색</button>
                    <button className="btn btn-default btn-reset" title="초기화" onClick={SearchReset}>
                        <FontAwesomeIcon icon={faUndo} />
                    </button>
                </div>
                <div className="btn-area">
                    <button className="btn btn-default btn-confirm" onClick={openList}>공람목록</button>
                    <button className="btn btn-default btn-confirm" onClick={openReqPage}>공람신청</button>
                    <button className="btn btn-default btn-refuse" onClick={shareHist}>공람신청이력</button>
                    <button className="btn btn-default btn-refuse" onClick={shareApprHist}>공람승인이력</button>
                    <button className="btn btn-default btn-primary" onClick={checkList}>공람승인관리</button>
                </div>
            </div>


            <Table option={tableOption} searchOption={searchIndex} refreshTokken={tableRefresh} />
            <Modal
                isOpen={reqDescModalToggle}
                onClose={() => setReqDescModalToggle(false)}
                header={<div className="modal-header-title">공람신청사유</div>}
                body={
                    <div className="content-inner-body">
                        <table className="board_view_area">
                            <tbody>
                            <tr>
                                <th className="W20">공람신청기간</th>
                                <td>
                                    <div className="enter-index-input">
                                        {(selectedNotePage?.display_start_dt || "")} ~ {(selectedNotePage?.display_end_dt || "")}
                                    </div>
                                </td>
                            </tr>
                            <tr>
                                <th>공람신청사유</th>
                                <td>
                                    <textarea className="enter-index-input" value = {selectedNotePage?.req_desc || ""} readOnly/>
                                </td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                }
                footer={
                    <div className="btn-area btn_area_right">
                        <button className="btn btn-default btn-primary" onClick={() => setReqDescModalToggle(false)}>확인</button>
                    </div>
                }
            />

            <Modal
                isOpen={refuseModalToggle}
                onClose={() => setRefuseModalToggle(false)}
                header={<div className="modal-header-title">반려사유 등록</div>}
                body={
                    <form className="formPageRefuse">
                        <div className="content-inner-body">
                            <table className="board_view_area">
                                <tbody>
                                <tr>
                                    <th className= 'W20'>반려사유</th>
                                    <td>
                                        <textarea {...formPageRefuse.register("refuse_desc", validationRules.refuse_desc)}/>
                                        <FormErrorMessage error={formPageRefuse.formState.errors.refuse_desc} />
                                    </td>
                                </tr>
                                </tbody>
                            </table>
                        </div>

                    </form>
                }
                footer={
                    <div className="btn-area btn_area_right">
                        <button className="btn btn-default btn-cancle"
                                onClick={() => {
                                    formPageRefuse.reset();
                                    setRefuseModalToggle(false);
                                }
                        }>취소</button>
                        <button className="btn btn-default btn-primary btn-refuse" onClick={() => refusePage()}>확인</button>
                    </div>
                }
            />
        </div>
    );
};

export default ShareCheck;
