import React, {useEffect, useState} from "react";
import Table from "../../component/Table";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faUndo} from "@fortawesome/free-solid-svg-icons";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import {format} from "date-fns";


const OpmsLogin = () => {
    const [startDate, setStartDate] = useState(null);
    const [endDate, setEndDate] = useState(null);

    const tableOption = {
        name:"사용자 접속 이력",           //테이블 제목
        id:"loginHist",                //테이블 ID
        enableCheckBox : false,      // 행 선택 checkbox 사용여부
        enableHeaderSort : true,    // 테이블 정렬 사용여부
        enablePaging : true,        // 테이블 페이징 사용여부
        pagingOption : {sizeSelect:{useAll:false,begin:10,end:50,size:10},pagingSize:5},          // 페이징 설정
        headers:[   // TODO - 헤더 묶음 기능(colspan, rowspan)
            {col:"no", title:"No.", width:"5%", sort:false, align:"center"},
            {col:"id",title:"사용자번호", width:"10%", sort:true, align:"center"},
            {col:"username",title:"아이디", width:"25%", sort:true, align:"center"},
            {col:"user_nm",title:"성명", width:"25%", sort:true,align:"center"},
            {col:"ip_addr",title:"IP", width:"25%", sort:true, align:"center"},
            {col:"dis_login_dt",title:"접속일시", width:"10%", sort:false, align:"center"}
        ],
        defaultSort:[{col:"dis_login_dt", direction:"desc"}],

        apiUrl:"/opms/loginHist/list",         // 목록조회 URL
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
                        <span>접속일시</span>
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
                        <span>사용자번호</span>
                        <input type="text" name="id" value={searchIndex.id === undefined ? "" : searchIndex.id} onChange={searchHandle}/>
                    </div>

                    <div className="search-index-row">
                        <span>아이디</span>
                        <input type="text" name="username" value={searchIndex.username === undefined ? "" : searchIndex.username} onChange={searchHandle}/>
                    </div>
                    <div className="search-index-row">
                        <span>성명</span>
                        <input type="text" name="user_nm" value={searchIndex.user_nm === undefined ? "" : searchIndex.user_nm} onChange={searchHandle}/>
                    </div>
                </div>
                <div className="search-btn">
                    <button className="btn btn-default btn-search mr10" onClick={search}>검색</button>
                    <button className="btn btn-default btn-reset" title="초기화" onClick={searchReset}><FontAwesomeIcon icon={faUndo} /></button>
                </div>
            </div>
            <Table option={tableOption} searchOption={{
                ...searchIndex,
                startDate: startDate ? format(startDate, "yyyy-MM-dd") : "",
                endDate: endDate ? format(endDate, "yyyy-MM-dd") : ""
            }} refreshTokken={tableRefresh} />
        </div>
    )
}

export default OpmsLogin;