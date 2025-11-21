import React, {useEffect, useState} from "react";
import {aiPopup} from "../../component/Popup";
import Table from "../../component/Table";

const ReturnHistPopup = () => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get('ptoken');
    const page_cd = aiPopup.getOpenerData(token).page_cd;

    const tableOption = {
        name:"반려이력 목록",           //테이블 제목
        id:"refuseHist",                //테이블 ID
        enableCheckBox : false,      // 행 선택 checkbox 사용여부
        enableHeaderSort : true,    // 테이블 정렬 사용여부
        enablePaging : true,        // 테이블 페이징 사용여부
        pagingOption : {sizeSelect:{useAll:false,begin:10,end:50,size:10},pagingSize:5},          // 페이징 설정
        headers:[   // TODO - 헤더 묶음 기능(colspan, rowspan)
            {col:"no", title:"No.", width:"5%", sort:false, align:"center"},
            {col:"refuse_desc",title:"반려내용", width:"10%", sort:true},
            {col:"request_mngt_nm",title:"반려자", width:"20%", sort:true},
            {col:"display_check_dt",title:"반려일", width:"20%", sort:true}
        ],
        apiUrl:"/check/refuse/hist",         // 목록조회 URL
        param:aiPopup.getOpenerData(token)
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
    const refreshRefuseHist = () => {
        const flag = tableRefresh;
        setTableRefresh(!flag);
    }

    // 검색 버튼 클릭
    const refuseHistSearch = (e) => {
        e.preventDefault();
        refreshRefuseHist();
    }

    // 검색 초기화 버튼 클릭
    const refuseHistSearchReset = (e) => {
        e.preventDefault();
        setSearchIndex({});
        refreshRefuseHist();
    }

    return (
        <div className="content-body">
            <h3>반려이력 조회</h3>
            <Table option={tableOption} searchOption={searchIndex} refreshTokken={tableRefresh}/>
            <div className="tar">
                <button className="btn btn-default" onClick={() => window.close()}>닫기</button>
            </div>
        </div>
    );
};

export default ReturnHistPopup;