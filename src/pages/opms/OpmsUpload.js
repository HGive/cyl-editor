import React, {useEffect, useState} from "react";
import Table from "../../component/Table";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faUndo} from "@fortawesome/free-solid-svg-icons";


const OpmsUpload = () => {

    const tableOption = {
        name:"파일 업로드 이력",           //테이블 제목
        id:"uploadHist",                //테이블 ID
        enableCheckBox : false,      // 행 선택 checkbox 사용여부
        enableHeaderSort : true,    // 테이블 정렬 사용여부
        enablePaging : true,        // 테이블 페이징 사용여부
        pagingOption: {
            sizeSelect: { useAll: false, begin: 10, end: 50, size: 10 },
            pagingSize: 5
        },      // 페이징 설정
        headers:[   // TODO - 헤더 묶음 기능(colspan, rowspan)
            {col:"upload_seq", title:"No.", width:"5%", sort:false, align:"center"},
            {col:"upload_ty",title:"업로드 메뉴", width:"10%", sort:true, align:"center"},
            {col:"file_seq",title:"파일번호", width:"10%", sort:true, align:"center"},
            {col:"org_file_nm",title:"파일명", width:"30%", sort:true, align:"center"},
            {col:"user_id",title:"아이디", width:"15%", sort:true, align:"center"},
            {col:"user_nm",title:"성명", width:"15%", sort:true, align:"center"},
            {col:"upload_dttm",title:"일자", width:"15%", sort:true, align:"center"}
        ],
        defaultSort:[{col:"upload_seq", direction:"desc"}],
        apiUrl:"/opms/upload/list",         // 목록조회 URL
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


    // 목록조회
    const [tableRefresh, setTableRefresh] = useState(false);
    const refreshUploadList = () => {
        const flag = tableRefresh;
        setTableRefresh(!flag);
    }

    // 검색 버튼 클릭
    const uploadSearch = (e) => {
        e.preventDefault();
        refreshUploadList();
    }

    // 검색 초기화 버튼 클릭
    const uploadSearchReset = (e) => {
        e.preventDefault();
        setSearchIndex({});
        refreshUploadList();
    }

    // select 옵션
    const uploadTyList = [
        { upload_ty: "page", upload_nm: "페이지 (page)" },
        { upload_ty: "board", upload_nm: "지원 (board)" },
        { upload_ty: "", upload_nm: "--" }
    ];

    const renderOptions = (options) => {
        if(options != null){
            return options.map(opt => (
                <option key={opt.upload_ty} value={opt.upload_ty}>
                    {opt.upload_nm}
                </option>
            ));
        }
    }

    return (
        <div className="content-body">
            <div className="search-area">
                <div className="search-index">
                    <div className="search-index-row">
                        <span>업로드 메뉴</span>
                        <select name="upload_ty" onChange={searchHandle}>
                            <option value="">선택하세요</option>
                            {renderOptions(uploadTyList)}
                        </select>
                    </div>
                    <div className="search-index-row">
                        <span>파일명</span>
                        <input type="text" name="org_file_nm" value={searchIndex.org_file_nm === undefined ? "" : searchIndex.org_file_nm} onChange={searchHandle}/>
                    </div>

                    <div className="search-index-row">
                        <span>아이디</span>
                        <input type="text" name="user_id" value={searchIndex.user_id === undefined ? "" : searchIndex.user_id} onChange={searchHandle}/>
                    </div>
                    <div className="search-index-row">
                        <span>성명</span>
                        <input type="text" name="user_nm" value={searchIndex.user_nm === undefined ? "" : searchIndex.user_nm} onChange={searchHandle}/>
                    </div>
                </div>
                <div className="search-btn">
                    <button className="btn btn-default btn-search mr10" onClick={uploadSearch}>검색</button>
                    <button className="btn btn-default btn-reset" title="초기화" onClick={uploadSearchReset}><FontAwesomeIcon icon={faUndo} /></button>
                </div>
            </div>
            <Table option={tableOption} searchOption={searchIndex} refreshTokken={tableRefresh} />
        </div>
    )
}

export default OpmsUpload;