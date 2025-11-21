import {useState} from "react";
import {useNavigate} from "react-router";
import { faUndo } from '@fortawesome/free-solid-svg-icons';
import Table from "../../component/Table";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";

const Project = () => {
    const navigate = useNavigate();
    const projectDetail = (projectData) => {
        navigate("/project/detail", {state : projectData});
    }

    //등록화면 이동
    const projectCreate = () => {
        navigate("/project/create");
    }

    // 연구과제 목록 테이블 옵션
    const tableOption = {
        name:"연구과제목록",           //테이블 제목
        id:"project",                //테이블 ID
        enableCheckBox : true,      // 행 선택 checkbox 사용여부
        enableHeaderSort : true,    // 테이블 정렬 사용여부
        enablePaging : true,        // 테이블 페이징 사용여부
        pagingOption : {sizeSelect:{useAll:false,begin:10,end:50,size:10},pagingSize:5},          // 페이징 설정
        headers:[   // TODO - 헤더 묶음 기능(colspan, rowspan)
            {col:"no", title:"No.", width:"5%", sort:false, align:"center"},
            {col:"pjt_id",title:"연구과제번호", width:"13%", sort:true},
            {col:"pjt_nm",title:"연구과제명", width:"30%", sort:true},
            {col:"pjt_st_dt",title:"시작일", width:"10%", sort:true},
            {col:"pjt_ed_dt",title:"종료일", width:"10%", sort:true},
            {col:"pjt_owner_nm",title:"연구책임자", width:"10%", sort:true},
            {col:"pjt_members_nm",title:"연구참여자", width:"20%", sort:true},
        ],
        apiUrl:"/project/list",         // 목록조회 URL
        colEventFn: [             // TODO - 열 이벤트 설정 => 상세보기 기능
            {col:"pjt_id",fn:projectDetail}
        ],
        topButtons : [
            <button className="top-btn btn_type1" onClick={projectCreate}>등록</button>
        ],
        // TODO - 검색영역 설정
    }

    // 검색 영역
    const [searchIndex, setSearchIndex] = useState({});
    const searchHandle = (e) => {
        const {name, value} = e.target;
        setSearchIndex(prevIndex => ({
            ...prevIndex,
            [name]:value
        }));
    }

    // Table에 tableRefresh를 props로 넘기고 Table에서 useEffect에 설정 => 부모창에서 tableRefresh 수정하면 Table 목록 조회 가능
    // 목록조회
    const [tableRefresh, setTableRefresh] = useState(false);
    const refreshProjectList = () => {
        const flag = tableRefresh;
        setTableRefresh(!flag);
    }

    // 검색 버튼 클릭
    const projectSearch = (e) => {
        e.preventDefault();
        refreshProjectList();
    }

    // 검색 초기화 버튼 클릭
    const projectSearchReset = (e) => {
        e.preventDefault();
        setSearchIndex({});
        refreshProjectList();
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
                </div>
                <div className="search-btn">
                    <button className="btn btn-default btn-search mr10" onClick={projectSearch}>검색</button>
                    <button className="btn btn-default btn-reset" title="초기화" onClick={projectSearchReset}><FontAwesomeIcon icon={faUndo} /></button>
                </div>
            </div>
            <Table option={tableOption} searchOption={searchIndex} refreshTokken={tableRefresh} />
        </div>
    )
}

export default Project;