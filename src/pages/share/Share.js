import React, {useContext, useState} from "react";
import { useNavigate } from "react-router";
import { commonApiGET, commonApiPOST } from "../../api/commonApi";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUndo } from "@fortawesome/free-solid-svg-icons";
import Table from "../../component/Table";
import Modal from "../../component/Modal";
import { useForm } from "react-hook-form";
import AuthContext from "../../context/AuthContext";

const Share = () => {
    const [apprReqCheckedRow, setApprReqCheckedRow] = useState([]);
    const [searchIndex, setSearchIndex] = useState({});
    const [notePageMap, setNotePageMap] = useState({});
    const [expandedProjectId, setExpandedProjectId] = useState(null);
    const [tableRefresh, setTableRefresh] = useState(false);
    const [checkedNotePages, setCheckedNotePages] = useState({});  // 추가
    const formPageRefuse = useForm({ mode: "onChange" });
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const onApprReqCheckBoxChange = (checkedRows) => {
        setApprReqCheckedRow(checkedRows);
    };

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

    const notePageList = async (projectRow) => {
        const { pjt_cd } = projectRow;
        try {
            const res = await commonApiGET("/share/notePage/openlist", { pjt_cd, user_mngt_no: user.user_mngt_no  });
            setNotePageMap((prev) => ({ ...prev, [pjt_cd]: res.list || [] }));
            setExpandedProjectId((prev) => (prev === pjt_cd ? null : pjt_cd));
        } catch (error) {
            console.error("노트페이지 조회 실패", error);
        }
    };

    const customRowRenderer = (row) => {
        if (expandedProjectId !== row.pjt_cd) return null;
        const notePages = notePageMap[row.pjt_cd] || [];

        const handlePageNmClick = (page) => {
            console.log('page', page);
            navigate("/share/shareDetail", { state: { page, refresh: true } });
        };

        return (
            <tr>
                <td colSpan={7} className="share_fold_box">
                    {notePages.length === 0 ? (
                        <div>공람내역이 존재하지 않습니다.</div>
                    ) : (
                        <table className="table table-sm table-bordered board_share">
                            <thead>
                            <tr>
                                <th>No</th>
                                <th className='W30'>노트명</th>
                                <th className='W30'>페이지명</th>
                                <th>상태</th>
                                <th>작성자</th>
                                <th>공람구분</th>
                                <th>공람기간</th>
                            </tr>
                            </thead>
                            <tbody>
                            {notePages.map((page, idx) => (
                                <tr key={idx}>
                                    <td>{idx + 1}</td>
                                    <td>{page.note_nm}</td>
                                    <td
                                        className="cp fwb"
                                        onClick={() => handlePageNmClick(page)}  // 클릭 이벤트
                                    >
                                        {page.page_nm}
                                    </td>
                                    <td>{page.page_status === 'C' ? '점검완료' : page.page_status}</td>
                                    <td>{page.page_owner}</td>
                                    <td>{page.op_status === 'my' ? '기본공람' : '신청공람'}</td>
                                    <td>{page.op_status  === 'my' ? '-' : page.display_start_dt + ' ~ ' + page.display_end_dt }</td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    )}
                </td>
            </tr>
        );
    };

    const tableOption = {
        name: "공람목록",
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
        apiUrl: "/share/project/shareProjectList",
        colEventFn: [{ col: "pjt_nm", fn: notePageList }],
        customRowRenderer,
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
                <div className="btn_area">
                    <div className="btn_area_left">
                        <button className="btn btn-default btn-primary" onClick={openList}>공람목록</button>
                        <button className="btn btn-default btn-confirm" onClick={openReqPage}>공람신청</button>
                        <button className="btn btn-default btn-refuse" onClick={shareHist}>공람신청이력</button>
                        <button className="btn btn-default btn-refuse" onClick={shareApprHist}>공람승인이력</button>
                        <button className="btn btn-default btn-refuse" onClick={checkList}>공람승인관리</button>
                    </div>
                    <div className="btn_area_right">
                        <button className="btn btn-default btn-search mr10" onClick={checkSearch}>검색</button>
                        <button className="btn btn-default btn-reset" title="초기화" onClick={SearchReset}>
                            <FontAwesomeIcon icon={faUndo} />
                        </button>
                    </div>
                </div>

            </div>

            <Table option={tableOption} searchOption={searchIndex} refreshTokken={tableRefresh} />
        </div>
    );
};

export default Share;
