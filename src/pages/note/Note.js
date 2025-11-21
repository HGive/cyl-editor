import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faUndo, faCircleInfo} from "@fortawesome/free-solid-svg-icons";
import Table from "../../component/Table";
import React, {useEffect, useState} from "react";
import {useNavigate} from "react-router";
import Modal from "../../component/Modal";
import {useForm} from "react-hook-form";
import FormErrorMessage, {validationRules} from "../../component/ValidationRules";
import {commonApiGET, commonApiPOST} from "../../api/commonApi";
import LoadingContext from "../../context/LoadingContext";
import {Dialog} from "../../component/Dialog";

const Note = () => {
    //노트 테이블 정보
    const [noteClickRow, setNoteClickRow] = useState({});

    //노트 등록 모달 정보
    const [noteModalToggle, setNoteModalToggle] = useState(false); //모달창 오픈 여부
    const [noteModalOption, setNoteModalOption] = useState({actionType: 'view'});
    const formA = useForm({mode: "onChange"});

    //노트 상세 모달 정보
    const [noteDetailModalToggle, setNoteDetailModalToggle] = useState(false); //모달창 오픈 여부

    const [projectList, setProjectList] = useState([]);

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

    const navigate = useNavigate();

    const getProjectList = async () => {
        try {
            const response = await commonApiGET('/note/myproject', '');
            setProjectList(response.list);
        } catch (error) {
            console.error("!!!!! ERROR USER SAVE !!!!! ", error);
        }
    }

    const projectDetail = (projectData) => {
        navigate("/project/detail", {state : projectData});
    }

    const noteDetail = (noteData) => {
        navigate("/note/detail", {state : {noteData : noteData}});
    }

    //테이블 체크박스 이벤트
    const onNoteClickChange = (clickRow) => {
        setNoteClickRow(clickRow);
        setNoteDetailModalToggle(true);
    }

    const tableOption = {
        name:"노트목록",           //테이블 제목
        id:"note",                //테이블 ID
        enableCheckBox : false,      // 행 선택 checkbox 사용여부
        clickChange : onNoteClickChange,
        enableHeaderSort : true,    // 테이블 정렬 사용여부
        enablePaging : true,        // 테이블 페이징 사용여부
        pagingOption : {sizeSelect:{useAll:false,begin:10,end:50,size:10},pagingSize:5},          // 페이징 설정
        headers:[   // TODO - 헤더 묶음 기능(colspan, rowspan)
            {col:"no", title:"No.", width:"5%", sort:false, align:"center"},
            {col:"pjt_id",title:"연구과제번호", width:"20%", sort:true},
            {col:"pjt_nm",title:"연구과제명", width:"30%", sort:true},
            {col:"note_nm",title:"노트명", width:"30%", sort:true},
            {col:"display_create_dt",title:"생성일시", width:"10%", sort:true},
            {col:"add",title:"", width:"5%", sort:false, fncol:"Y", content:<FontAwesomeIcon icon={faCircleInfo} />}
        ],
        apiUrl:"/note/list",         // 목록조회 URL
        colEventFn: [             // TODO - 열 이벤트 설정 => 상세보기 기능
            /*{col:"pjt_id",fn:projectDetail},*/
            {col:"note_nm",fn:noteDetail}
        ],
        topButtons : [
            <button key="add" className="top-btn btn_type1" onClick={() => {
                getProjectList();
                setNoteModalToggle(true);
                setNoteModalOption({actionType: 'add'});
            }}>등록</button>
        ]
        // TODO - 검색영역 설정
    }

    // 목록조회
    const [tableRefresh, setTableRefresh] = useState(false);
    const refreshList = () => {
        const flag = tableRefresh;
        setTableRefresh(!flag);
    }

    // 검색 버튼 클릭
    const noteSearch = (e) => {
        e.preventDefault();
        refreshList();
    }

    // 검색 초기화 버튼 클릭
    const SearchReset = (e) => {
        e.preventDefault();
        setSearchIndex({});
        refreshList();
    }

    const createNote = (e) => {
        e.preventDefault();
    }

    const renderOptions = (options) => {
        if(options != null){
            return options.map(opt => (
                <option key={opt.pjt_cd} value={opt.pjt_cd}>
                    {opt.pjt_nm}
                </option>
            ));
        }
    }

    //노트저장
    const noteSave = async (actionType) => {
        const isValid = await formA.trigger(); // formA 필드 유효성 검사
        if (isValid) {
            const formData = formA.getValues(); // formA 필드 데이터
            try {
                let noteFormData = {};
                let url = '';
                if(actionType === 'add'){
                    url = '/note/save';
                    noteFormData = {
                        ...formData
                    }
                } else if (actionType === 'update'){
                    url = '/note/modify'
                    noteFormData = {
                        ...formData,
                        note_cd : noteClickRow.note_cd
                    }
                }
                const response = await commonApiPOST(url, noteFormData);
                const data = response.data;
                if (data.result) {
                    alert(data.message);
                    formA.reset();
                    setNoteModalToggle(false);
                    setNoteModalOption({actionType: 'view'});
                    refreshList();
                } else {
                    alert(data.message);
                }
            } catch (error) {
                console.error("!!!!! ERROR PROJECT SAVE !!!!! ", error);
            }
        } else {
            console.log("유효성 실패")
        }
    }

    const noteDelete = async () => {
        if(noteClickRow){
            var options = {icon: 'info',
                title: '노트 삭제',
                text: '해당 노트를 삭제하시겠습니까?',
            };
            Dialog.confirm(options,async function() {
                    const noteData = {note_cd: noteClickRow.note_cd};
                    try {
                        const response = await commonApiPOST('/note/delete', noteData);
                        const data = response.data;
                        if (data.result) {
                            alert(data.message);
                            setNoteDetailModalToggle(false);
                            refreshList();
                        } else {
                            alert(data.message);
                        }
                    } catch (error) {
                        console.error("!!!!! ERROR PROJECT SAVE !!!!! ", error);
                    }

            });
        }else {
            Dialog.alert({icon: 'info', title: '', text: '노트를 선택하시기 바랍니다.'});
        }
    }

    //noteModal FORM 초기값 세팅
    useEffect(() => {
        if (noteModalOption.actionType === 'update') {
            formA.reset({ pjt_nm: noteClickRow.pjt_nm, note_nm: noteClickRow.note_nm}); // 수정 모드 과제명 기존 값으로 세팅
        } else if (noteModalOption.actionType === 'add') {
            formA.reset({note_nm: ''});
        }
    }, [noteModalOption]);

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
                    <div className="search-index-row">
                        <span>노트명</span>
                        <input type="text" name="note_nm" value={searchIndex.note_nm === undefined ? "" : searchIndex.note_nm} onChange={searchHandle}/>
                    </div>
                </div>
                <div className="search-btn">
                    <button className="btn btn-default btn-search mr10" onClick={noteSearch}>검색</button>
                    <button className="btn btn-default btn-reset" title="초기화" onClick={SearchReset}><FontAwesomeIcon icon={faUndo} /></button>
                </div>
            </div>
            <Table option={tableOption} searchOption={searchIndex} refreshTokken={tableRefresh} />

            {/*노트등록*/}
            <Modal
                isOpen={noteModalToggle}
                onClose={() => setNoteModalToggle(false)}
                header={<div className="modal-header-title">{noteModalOption.actionType === 'add'? "노트 등록" : "노트 수정"} </div>}
                body={
                    <form className="formA">
                        <div className="content-inner-body">
                            <table className="board_view_area">
                                <colgroup>
                                    <col width={"13%"} />
                                    <col width={"*"} />
                                </colgroup>
                                <tbody>
                                    <tr>
                                        <th>연구과제명</th>
                                        <td>
                                            {noteModalOption.actionType === 'add' ?
                                                <select name="pjt_cd" {...formA.register("pjt_cd")}>
                                                    <option value="">선택하세요</option>
                                                    {renderOptions(projectList)}
                                                </select> :
                                                <input type="text" name="pjt_nm" className="enter-index-input" {...formA.register("pjt_nm")} readOnly={true}/>
                                            }
                                        </td>
                                    </tr>
                                    <tr>
                                        <th>노트명</th>
                                        <td>
                                            <input type="text" name="note_nm" className="enter-index-input" {...formA.register("note_nm")}/>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </form>
                }
                footer={
                    <div className="btn-area btn_area_right">
                        {noteModalOption.actionType === 'add' ?
                            <button className="btn btn-default btn-primary btn-add" onClick={() => noteSave('add')}>등록</button> :
                            <button className="btn btn-default btn-primary btn-update" onClick={() => noteSave('update')}>저장</button>
                        }
                        <button className="btn btn-default btn-cancle" onClick={() => {setNoteModalToggle(false);setNoteModalOption({actionType: 'view'});}}>취소</button>
                    </div>
                }
            />

            {/*노트상세*/}
            <Modal
                isOpen={noteDetailModalToggle}
                onClose={() => setNoteDetailModalToggle(false)}
                header={<div className="modal-header-title">노트상세</div>}
                body={
                    <form className="formA">
                        <div className="content-inner-body">
                            <table className="board_view_area">
                                <colgroup>
                                    <col width={"13%"} />
                                    <col width={"*"} />
                                </colgroup>
                                <tbody>
                                <tr>
                                    <th>연구과제명</th>
                                    <td>
                                        {noteClickRow.pjt_nm}
                                    </td>
                                </tr>
                                <tr>
                                    <th>노트명</th>
                                    <td>
                                        {noteClickRow.note_nm}
                                    </td>
                                </tr>
                                </tbody>
                            </table>
                        </div>
                    </form>
                }
                footer={
                    <div className="btn-area btn_area_right">
                        <button className="btn btn-default btn-update mr5" onClick={() => {
                                                                                        setNoteDetailModalToggle(false);
                                                                                        setNoteModalToggle(true);
                                                                                        setNoteModalOption({actionType: 'update'});
                                                                                    }}>수정</button>
                        <button className="btn btn-default btn-delete mr5" onClick={() => {
                                                                                        noteDelete();
                                                                                    }}>삭제</button>
                        <button className="btn btn-default btn-cancle" onClick={() => {setNoteDetailModalToggle(false);}}>취소</button>
                    </div>
                }
            />
        </div>
    )
}

export default Note;