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
import FormErrorMessage, {validationRules} from "../../component/ValidationRules";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import {format} from "date-fns";



const ShareReq = () => {
    const [searchIndex, setSearchIndex] = useState({});
    const [notePageMap, setNotePageMap] = useState({});
    const [expandedProjectId, setExpandedProjectId] = useState(null);
    const [selectedProjectOwner, setSelectedProjectOwner] = useState(null);
    const [tableRefresh, setTableRefresh] = useState(false);
    const [checkedPageCds, setCheckedPageCds] = useState([]);
    const [checkedRows, setCheckedRows] = useState([]);
    const [startDate, setStartDate] = useState(null);
    const [endDate, setEndDate] = useState(null);

    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    //신청 모달 설정

    const formReq = useForm({mode: "onChange"});
    const [reqOpenModalToggle, setReqOpenModalToggle] = useState(false);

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


    const reqOpenNoteModal = (e) => {
        e.preventDefault();
        if (checkedPageCds.length === 0) {
            alert("대상을 선택하세요.");
            return;
        }
        setReqOpenModalToggle(true);
    }


    const handleCheckboxChange = (page, checked) => {
        setCheckedPageCds((prev) => {
            const next = checked
                ? [...prev, page.page_cd]
                : prev.filter(cd => cd !== page.page_cd);

            // checkedRows도 함께 업데이트
            const allPages = Object.values(notePageMap).flat();
            const nextCheckedRows = allPages.filter(pg => next.includes(pg.page_cd));
            setCheckedRows(nextCheckedRows);

            return next;
        });
    };

    // 노트페이지 조회
    const notePageList = async (projectRow) => {
        const { pjt_cd, pjt_owner } = projectRow;
        setSelectedProjectOwner(pjt_owner);
        try {
            const res = await commonApiGET("/share/notePage/list", { pjt_cd, user_mngt_no: user.user_mngt_no  });
            setNotePageMap((prev) => ({ ...prev, [pjt_cd]: res.list || [] }));
            setExpandedProjectId((prev) => (prev === pjt_cd ? null : pjt_cd));
        } catch (error) {
            console.error("노트페이지 조회 실패", error);
        }
    };

    // 노트페이지 랜더링
    const customRowRenderer = (row) => {
        if (expandedProjectId !== row.pjt_cd) return null;
        const notePages = notePageMap[row.pjt_cd] || [];

        return (
            <tr>
                <td colSpan={7} className="share_fold_box">
                    {notePages.length === 0 ? (
                        <div>공람내역이 존재하지 않습니다.</div>
                    ) : (
                        <table className="table table-sm table-bordered board_share" style={{ marginTop: 10 }}>
                            <thead>
                            <tr>
                                <th>No</th>
                                <th className="W30">노트명</th>
                                <th className="W30">페이지명</th>
                                <th>상태</th>
                                <th>작성자</th>
                                <th className="W5">
                                    <button className="btn btn-default btn-confirm" onClick={reqOpenNoteModal}>공람신청</button>
                                </th>
                            </tr>
                            </thead>
                            <tbody>
                            {notePages.map((page, idx) => (
                                <tr key={idx}>
                                    <td>{idx + 1}</td>
                                    <td>{page.note_nm}</td>
                                    <td>{page.page_nm}</td>
                                    <td>{page.page_status === 'C' ? '점검완료' : page.page_status}</td>
                                    <td>{page.page_owner}</td>
                                    <td>
                                        <input
                                            type="checkbox"
                                            value={page.page_cd}
                                            checked={checkedPageCds.includes(page.page_cd)}
                                            onChange={(e) => handleCheckboxChange(page, e.target.checked)}
                                        />
                                    </td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    )}
                </td>
            </tr>
        );
    };

    // 과제목록 테이블
    const tableOption = {
        name: "공람신청",
        id: "note",
        enableCheckBox: false,
        enableHeaderSort: true,
        enablePaging: true,
        pagingOption: { sizeSelect: { useAll: false, begin: 10, end: 50, size: 10 }, pagingSize: 5 },
        headers: [
            { col: "no", title: "No.", width: "5%", sort: false, align: "center" },
            { col: "pjt_st_dt", title: "연구시작일", width: "10%", sort: true },
            { col: "pjt_ed_dt", title: "연구종료일", width: "10%", sort: true },
            { col: "pjt_id", title: "연구과제번호", width: "20%", sort: true },
            { col: "pjt_nm", title: "연구과제명", width: "30%", sort: true },
            { col: "pjt_owner_nm", title: "연구책임자", width: "10%", sort: true },
            { col: "pjt_status", title: "완료여부", width: "5%", sort: true },
        ],
        apiUrl: "/share/project/list",
        colEventFn: [{ col: "pjt_nm", fn: notePageList }],
        customRowRenderer,
    };

    //공람 신청
    const reqOpenNote = async () => {
        const isValid = await formReq.trigger(); // formA 필드 유효성 검사
        if (isValid) {
            const formData = formReq.getValues(); // formA 필드 데이터
            const checkedCd = checkedPageCds;
            const pageData = {
                ...formData,
                page_cd_list: checkedCd,
                user_mngt_no : user.user_mngt_no,
                check_mngt_no : selectedProjectOwner ,
                start_dt : format(startDate, "yyyy-MM-dd"),
                end_dt : format(endDate, "yyyy-MM-dd"),
            };
            try {
                const response = await commonApiPOST('/share/notePage/req', pageData);
                const data = response.data;
                if (data.result) {
                    alert(data.message);
                    setReqOpenModalToggle(false);
                    setCheckedPageCds([]);
                    setCheckedRows([]);

                    if (expandedProjectId) {
                        await notePageList({ pjt_cd: expandedProjectId });  // 현재 열려있는 과제만 다시 가져오기
                    }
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
                    <button className="btn btn-default btn-primary" onClick={openReqPage}>공람신청</button>
                    <button className="btn btn-default btn-refuse" onClick={shareHist}>공람신청이력</button>
                    <button className="btn btn-default btn-refuse" onClick={shareApprHist}>공람승인이력</button>
                    <button className="btn btn-default btn-refuse" onClick={checkList}>공람승인관리</button>
                </div>

            </div>

            <Table option={tableOption} searchOption={searchIndex} refreshTokken={tableRefresh} />
            <Modal
                isOpen={reqOpenModalToggle}
                onClose={() => setReqOpenModalToggle(false)}
                header={<div className ="modal-header-title">공람신청</div>}
                body={
                    <form className="formReq">
                        <div className="content-inner-body">
                            <table className="board_view_area">
                                <tbody>
                                <tr>
                                    <th className="W20">공람기간</th>
                                    <td>
                                        <div className="enter-index-input">
                                            <DatePicker
                                                selected={startDate}
                                                onChange={(date) => {
                                                    setStartDate(date);
                                                    if (endDate && date > endDate) {
                                                        setEndDate(null); // 시작일이 종료일보다 늦으면 초기화
                                                    }
                                                }}
                                                selectsStart
                                                startDate={startDate}
                                                endDate={endDate}
                                                dateFormat="yyyy-MM-dd"
                                                placeholderText="시작일 선택"
                                            />
                                            ~
                                            <DatePicker
                                                selected={endDate}
                                                onChange={(date) => setEndDate(date)}
                                                selectsEnd
                                                startDate={startDate}
                                                endDate={endDate}
                                                minDate={startDate}
                                                dateFormat="yyyy-MM-dd"
                                                placeholderText="종료일 선택"
                                            />
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <th>공람신청사유</th>
                                    <td>
                                        <textarea className="" {...formReq.register("req_desc", validationRules.req_desc)}/>
                                        <FormErrorMessage error={formReq.formState.errors.req_desc} />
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
                                    formReq.reset();
                                    setStartDate(null);      // DatePicker 상태 초기화
                                    setEndDate(null);
                                    setReqOpenModalToggle(false);
                                }

                        }>취소</button>
                        <button className="btn btn-default btn-primary btn-refuse" onClick={() => reqOpenNote()}>확인</button>
                    </div>
                }
            />
        </div>
    );
};

export default ShareReq;
