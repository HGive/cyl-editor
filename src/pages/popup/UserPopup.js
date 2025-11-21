import { useState, useEffect } from "react";
import {aiPopup} from "../../component/Popup";
import Table from "../../component/Table";

const UserPopup = () => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get('ptoken');

    /*useEffect(()=> {
        // 부모창의 전송데이터 가져오기
        var parentData = aiPopup.getOpenerData(token);
        console.log('부모창 데이터:', parentData);
    },[]);*/

    const [checkedRow, setCheckedRow] = useState([]);
    const onCheckBoxChange = (checkedRows) => {
        setCheckedRow(checkedRows);
    }

    // 부모창으로 팝업창 데이터 전송
    const callbackUserSelect = (e) => {
        e.preventDefault();
        aiPopup.setChildData(token, checkedRow);
        window.close()
    }

    const tableOption = {
        name:"사용자목록",           //테이블 제목
        id:"myinfo",                //테이블 ID
        enableCheckBox : true,      // 행 선택 checkbox 사용여부
        checkBoxChangeEvent : onCheckBoxChange,
        enableHeaderSort : true,    // 테이블 정렬 사용여부
        enablePaging : true,        // 테이블 페이징 사용여부
        pagingOption : {sizeSelect:{useAll:false,begin:10,end:50,size:10},pagingSize:5},          // 페이징 설정
        headers:[   // TODO - 헤더 묶음 기능(colspan, rowspan)
            {col:"no", title:"No.", width:"5%", sort:false, align:"center"},
            {col:"user_id",title:"아이디", width:"45%", sort:true},
            {col:"user_nm",title:"이름", width:"50%", sort:true}
        ],
        apiUrl:"/user/list",         // 목록조회 URL
    }

    const [searchIndex, setSearchIndex] = useState({});

    return (
        <div className="content-body">
            {/*userpopup
            <button  type="button" className="btn-popup" onClick={dataPost}>데이터전송</button>*/}
            <h3>사용자 선택</h3>
            <Table option={tableOption} searchOption={searchIndex} />
            <div className="tar">
                <button className="btn btn-default" onClick={callbackUserSelect}>선택</button>
            </div>
        </div>
    );
};

export default UserPopup;