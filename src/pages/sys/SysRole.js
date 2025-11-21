import React, { useState } from 'react';
import Table from "../../component/Table";
import Modal from "../../component/Modal";
import {useForm} from "react-hook-form";
import {commonApiPOST} from "../../api/commonApi";

const SysRole = () => {
    const [searchIndex, setSearchIndex] = useState({});
    const [tableRefresh, setTableRefresh] = useState(false);

    const tableOption = {
        name:"권한목록",           //테이블 제목
        id:"sysrole",                //테이블 ID
        enableCheckBox : false,      // 행 선택 checkbox 사용여부
        enableHeaderSort : false,    // 테이블 정렬 사용여부
        enablePaging : true,        // 테이블 페이징 사용여부
        pagingOption : {sizeSelect:{useAll:false,begin:10,end:50,size:10},pagingSize:5},          // 페이징 설정
        headers:[   // TODO - 헤더 묶음 기능(colspan, rowspan)
            {col:"no", title:"No.", width:"5%", sort:false, align:"center"},
            {col:"role_nm",title:"권한명", width:"45%", sort:true, align:"center"},
            {col:"role_desc",title:"권한설명", width:"50%", sort:true, align:"center"},

        ],
        apiUrl:"/sys/role/list",         // 목록조회 URL
        // TODO - 검색영역 설정
    }


    return (
        <div className="content-body">
            <Table option={tableOption} searchOption={searchIndex} refreshTokken={tableRefresh} />
        </div>
    )
};

export default SysRole;