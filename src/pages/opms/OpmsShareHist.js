import React, {useEffect, useState} from "react";
import Table from "../../component/Table";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faUndo} from "@fortawesome/free-solid-svg-icons";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import {format} from "date-fns";


const OpmsShareHist = () => {
    const [startDate, setStartDate] = useState(null);
    const [endDate, setEndDate] = useState(null);

    const tableOption = {
        name:"공람 이력",           //테이블 제목
        id:"ShareHist",                //테이블 ID
        enableCheckBox : false,      // 행 선택 checkbox 사용여부
        enableHeaderSort : true,    // 테이블 정렬 사용여부
        enablePaging : true,        // 테이블 페이징 사용여부
        pagingOption : {sizeSelect:{useAll:false,begin:10,end:50,size:10},pagingSize:5},          // 페이징 설정
        headers:[   // TODO - 헤더 묶음 기능(colspan, rowspan)
            {col:"no", title:"No.", width:"", sort:false, align:"center"},
            {col:"pjt_nm",title:"연구과제명", width:"", sort:true, align:"center"},
            {col:"pjt_id",title:"연구과제번호", width:"", sort:true, align:"center"},
            {col:"note_nm",title:"노트명", width:"", sort:true,align:"center"},
            {col:"page_nm",title:"페이지명", width:"", sort:true, align:"center"},
            {col:"display_start_dt",title:"공람시작일", width:"", sort:true, align:"center"},
            {col:"display_end_dt",title:"공람종료일", width:"", sort:true, align:"center"},
            {col:"request_mngt_nm",title:"요청자", width:"", sort:true, align:"center"},
            {col:"check_mngt_nm",title:"처리자", width:"", sort:true, align:"center"},
            {col:"op_status",title:"처리상태", width:"", sort:true, align:"center"},
            {col:"display_check_dt",title:"처리일시", width:"", sort:true, align:"center"}
        ],
        defaultSort:[{col:"display_check_dt", direction:"desc"}],

        apiUrl:"/opms/shareHist/list",         // 목록조회 URL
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
    const refreshList = () => {
        const flag = tableRefresh;
        setTableRefresh(!flag);
    }
    // 검색 버튼 클릭
    const search = (e) => {
        e.preventDefault();
        refreshList();
    }
    // 검색 초기화 버튼 클릭
    const searchReset = (e) => {
        e.preventDefault();
        setSearchIndex({});
        setStartDate(null);
        setEndDate(null);
        refreshList();
    }

    return (
        <div className="content-body">
            <div className="search-area">
                <div className="search-index">

                    <div className="search-index-row">
                        <span>처리일시</span>
                        <div className="enter-index-input">
                            <DatePicker
                                selected={startDate}
                                onChange={(date) => {
                                    setStartDate(date);
                                    if (endDate && date > endDate) {
                                        setEndDate(null); // 시작일이 종료일보다 늦으면 초기화
                                    }else{
                                        refreshList();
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
                                onChange={(date) => {setEndDate(date); refreshList();}}
                                selectsEnd
                                startDate={startDate}
                                endDate={endDate}
                                minDate={startDate}
                                dateFormat="yyyy-MM-dd"
                                placeholderText="종료일 선택"
                            />
                        </div>
                    </div>
                    <div className="search-index-row">
                        <span>요청자</span>
                        <input type="text" name="request_mngt_nm" value={searchIndex.request_mngt_nm === undefined ? "" : searchIndex.request_mngt_nm} onChange={searchHandle}/>

                    </div>
                    <div className="search-index-row">
                        <span>처리자</span>
                        <input type="text" name="check_mngt_nm" value={searchIndex.check_mngt_nm === undefined ? "" : searchIndex.check_mngt_nm} onChange={searchHandle}/>
                    </div>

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
                    <button className="btn btn-default btn-search mr10" onClick={search}>검색</button>
                    <button className="btn btn-default btn-reset" title="초기화" onClick={searchReset}><FontAwesomeIcon icon={faUndo} /></button>
                </div>
            </div>
            <Table option={tableOption} searchOption={{
                ...searchIndex,
                display_start_dt: startDate ? format(startDate, "yyyy-MM-dd") : "",
                display_end_dt: endDate ? format(endDate, "yyyy-MM-dd") : ""
            }} refreshTokken={tableRefresh} />
        </div>
    )
}

export default OpmsShareHist;