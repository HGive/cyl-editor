import React, {useEffect, useState} from "react";
import {aiPopup} from "../../component/Popup";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faCircleInfo, faMagnifyingGlass, faReply,faXmark} from "@fortawesome/free-solid-svg-icons";
import Table from "../../component/Table";
import Modal from "../../component/Modal";
import FormErrorMessage, {validationRules} from "../../component/ValidationRules";
import Editor from "../../component/Editor";
import {commonApiGET, commonApiPOST} from "../../api/commonApi";
import {Base64} from "js-base64";

const PageSaveHist = () => {
    //미리보기
    const [previewModalToggle, setPreviewModalToggle] = useState(false);
    const [editorOption, setEditorOption] = useState({});

    const params = new URLSearchParams(window.location.search);
    const token = params.get('ptoken');

    const onNoteClickChange = async(clickRow,rowIdx,col) => {
        const pageData = {page_cd : aiPopup.getOpenerData(token).page_cd, edit_seq : clickRow.edit_seq };
        try {
            const response = await commonApiGET('/page/editor/info', pageData);
            const editContent = Base64.decode(response.edit_content ?? "");
            if(col.col === 'preview'){
                    setEditorOption({id:'editorpreview', content: editContent, mode: "view", height: "400px"});
                    setPreviewModalToggle(true);
            } else if(col.col === 'apply') {
                //테스트용 데이터
                var data = {editContent:editContent, apply: "Y"}
                aiPopup.setChildData(token,data);
                window.close();
            }
        }catch (error) {
            console.error("!!!!! ERROR EDITOR INFO !!!!! ", error);
        }
    }

    const tableOption = {
        name:"저장이력",           //테이블 제목
        id:"pageSaveHist",                //테이블 ID
        clickChange : onNoteClickChange,
        enableCheckBox : false,      // 행 선택 checkbox 사용여부
        enableHeaderSort : true,    // 테이블 정렬 사용여부
        enablePaging : true,        // 테이블 페이징 사용여부
        pagingOption : {sizeSelect:{useAll:false,begin:10,end:50,size:10},pagingSize:5},          // 페이징 설정
        headers:[   // TODO - 헤더 묶음 기능(colspan, rowspan)
            {col:"no", title:"No.", width:"10%", sort:false, align:"center"},
            {col:"page_owner_nm",title:"작성자", width:"30%"},
            {col:"display_create_dt",title:"생성일시", width:"40%"},
            {col:"preview",title:"미리보기", width:"10%", sort:false, fncol:"Y", content:<FontAwesomeIcon icon={faMagnifyingGlass}/>},
            {col:"apply",title:"적용", width:"10%", sort:false, fncol:"Y", content:<FontAwesomeIcon icon={faReply} />}
        ],
        apiUrl:"/page/saveHist",         // 목록조회 URL
        param : aiPopup.getOpenerData(token)
        // TODO - 검색영역 설정
    }

    // 목록조회
    const [tableRefresh, setTableRefresh] = useState(false);
    const refreshList = () => {
        const flag = tableRefresh;
        setTableRefresh(!flag);
    }

    // 검색 버튼 클릭
    const editorSearch = (e) => {
        e.preventDefault();
        refreshList();
    }

    // 검색 초기화 버튼 클릭
    const SearchReset = (e) => {
        e.preventDefault();
        setSearchIndex({});
        refreshList();
    }

    // 검색 영역
    const [searchIndex, setSearchIndex] = useState({});
    const searchHandle = (e) => {
        const {name, value} = e.target;
        setSearchIndex(prevIndex => ({
            ...prevIndex,
            [name]:value
        }));
        console.log(searchIndex)
    }

    return (
        <div className="content-body" >
            <h3>저장이력 조회</h3>
            <Table option={tableOption} searchOption={searchIndex} refreshTokken={tableRefresh}/>
            <div className="tar">
                <button className="btn btn-default" onClick={() => window.close()}>닫기</button>
            </div>

            {/*미리보기 모달*/}
            <Modal
                isOpen={previewModalToggle}
                onClose={() => setPreviewModalToggle(false)}
                header={<div className="modal-header-title">미리보기<div className="btn_area_right"><FontAwesomeIcon icon={faXmark} onClick={() => setPreviewModalToggle(false)}/></div></div>}
                body={
                    <div className="content-inner-body">
                        <Editor option={editorOption}/>
                    </div>
                }
            />
        </div>
    );
};

export default PageSaveHist;