import React, {useEffect, useState} from "react";
import Table from "../../component/Table";


const OpmsMenu = () => {
    //메뉴정보 모달
    const menuDetail = (menu) => {
        console.log(menu);
    }

    const tableOption = {
        name:"메뉴목록",           //테이블 제목
        id:"deptmenu",                //테이블 ID
        enableCheckBox : false,      // 행 선택 checkbox 사용여부
        enableHeaderSort : false,    // 테이블 정렬 사용여부
        enablePaging : true,        // 테이블 페이징 사용여부
        pagingOption : {sizeSelect:{useAll:false,begin:10,end:50,size:10},pagingSize:5},          // 페이징 설정
        headers:[   // TODO - 헤더 묶음 기능(colspan, rowspan)
            {col:"no", title:"No.", width:"5%", sort:false, align:"center"},
            {col:"menu_ty",title:"구분", width:"10%", sort:true},
            {col:"menu_id",title:"메뉴ID", width:"25%", sort:true},
            {col:"menu_title",title:"메뉴명", width:"25%", sort:true},
            {col:"menu_url",title:"메뉴URL", width:"25%", sort:true},
            {col:"edit",title:"수정", width:"10%", sort:false}
        ],
        colEventFn: [             // TODO - 열 이벤트 설정 => 상세보기 기능
            {col:"menu_id",fn:menuDetail}
        ],
        apiUrl:"/opms/menu/list",         // 목록조회 URL
        // TODO - 검색영역 설정
    }
    const [searchIndex, setSearchIndex] = useState({menu_id: 'ROOT'});
    const [tableRefresh, setTableRefresh] = useState(false);
    return (
        <div className="content-body">
            <Table option={tableOption} searchOption={searchIndex} refreshTokken={tableRefresh} />
        </div>
    )
}

export default OpmsMenu;