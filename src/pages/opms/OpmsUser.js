import React, {useEffect, useState} from "react";
import TreeView from "../../component/TreeView";
import {commonApiGET, commonApiPOST} from "../../api/commonApi";
import Table from "../../component/Table";
import Modal from "../../component/Modal";
import {useForm} from "react-hook-form";
import {aiPopup} from "../../component/Popup";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import { faUndo } from '@fortawesome/free-solid-svg-icons';

const OpmsUser = () => {
    const [data, setData] = useState([{"id": null, "label": null, "parent_id": null, "parent_nm": null}]); //조직도 tree 데이터 (id: 코드값, label: 이름, parent_id: 상위코드)
    const [selectedNode, setSelectedNode] = useState(null); //선택된 node

    const [searchIndex, setSearchIndex] = useState({});
    const searchHandle = (e) => {
        const {name, value} = e.target;
        setSearchIndex(prevIndex => ({
            ...prevIndex,
            [name]:value
        }));
    }
    const [tableRefresh, setTableRefresh] = useState(false);
    const refreshUserList = () => {
        const flag = tableRefresh;
        setTableRefresh(!flag);
    }

    // 검색 버튼 클릭
    const userSearch = (e) => {
        e.preventDefault();
        refreshUserList();
    }

    // 검색 초기화 버튼 클릭
    const userSearchReset = (e) => {
        e.preventDefault();
        setSearchIndex({});
        refreshUserList();
    }

    const [selectedUser, setSelectedUser] = useState(null);
    const [modalToggle, setModalToggle] = useState(false); //모달창 오픈 여부
    const formA = useForm({mode: "onChange", defaultValues: {useYn: "Y"}});

    //부서트리 조회
    const getDeptData = async () => {
        try {
            const response = await commonApiGET('/opms/dept/list','');
            const treeData = response.list.map(item => ({
                id: item.dept_cd,
                label: item.dept_nm,
                parent_id: item.upper_cd,
                parent_nm: item.upper_nm
            }));
            setData(treeData);
        } catch (error) {
            console.error("!!!!! ERROR DEPT TREE !!!!! ", error);
        }
    }

    //부서트리 선택
    const handleNodeSelect = (node) => {
        setSelectedNode(node);
        const params = {};
        params.dept_cd = node.id;
        setSearchIndex(params);
    };

    //사용자 정보 수정 모달
    const userDetail = (userInfo) => {
        setSelectedUser(userInfo);
        setModalToggle('modify');
    }

    const tableOption = {
        name:"사용자목록",           //테이블 제목
        id:"deptuser",                //테이블 ID
        enableCheckBox : false,      // 행 선택 checkbox 사용여부
        enableHeaderSort : true,    // 테이블 정렬 사용여부
        enablePaging : true,        // 테이블 페이징 사용여부
        pagingOption : {sizeSelect:{useAll:false,begin:10,end:50,size:10},pagingSize:5},          // 페이징 설정
        headers:[   // TODO - 헤더 묶음 기능(colspan, rowspan)
            {col:"no", title:"No.", width:"5%", sort:false, align:"center"},
            {col:"user_id",title:"아이디", width:"30%", sort:true},
            {col:"user_nm",title:"성명", width:"30%", sort:true},
            {col:"whole_nm",title:"부서", width:"15%", sort:true},
            {col:"role_desc",title:"권한", width:"15%", sort:true},
            {col:"edit",title:"수정", width:"5%", sort:false}
        ],
        colEventFn: [             // TODO - 열 이벤트 설정 => 상세보기 기능
            {col:"user_id",fn:userDetail}
        ],
        apiUrl:"/opms/user/list",         // 목록조회 URL
        // TODO - 검색영역 설정
    }

    //사용자 등록 모달
    const userAdd = () => {
        setModalToggle('add');
    }

    //사용자 정보 수정 - 부서선택 팝업
    const deptPopup = () => {
        var view = 'DeptPopup';
        var settings = {width : 500, height : 600, center : 1, resizable : 0};

        var winObj = aiPopup.open(view, settings,function(popData) {
            if (popData) {
                formA.setValue('dept_cd', popData.id);
                formA.setValue('dept_nm', popData.label);
            }
        },'DeptPopup');
    }

    //사용자 정보 수정 저장
    const deptSave = async (e, mode) => {
        e.preventDefault();
        const isValid = await formA.trigger(); // formA 필드 유효성 검사
        if (isValid) {
            const userData = formA.getValues(); // formA 필드 데이터
            if(mode === 'modify'){
                userData.user_mngt_no = selectedUser.user_mngt_no;
            }
            try {
                let response;
                if(mode === 'add'){
                    response = await commonApiPOST('/opms/user/add', userData);
                } else {
                    response = await commonApiPOST('/opms/user/modify', userData);
                }
                const data = response.data;
                alert(data.message);
                formA.reset();
                setModalToggle(false);
                setTableRefresh(!tableRefresh);
            } catch (error) {
                console.error("!!!!! ERROR USER MODIFY !!!!! ", error);
            }
        }
    }

    useEffect(()=> {
        getDeptData();
    }, []);

    return (
        <div className="content-body">
            <div className="opms-tree-left">
                <TreeView data={data} onNodeSelect={handleNodeSelect} />
            </div>
            {selectedNode !== null && (
                <div className="opms-detail-right">
                    <div className="search-area">
                        <div className="search-index">
                            <div className="search-index-row">
                                <span>아이디</span>
                                <input type="text" name="user_id" value={searchIndex.user_id === undefined ? "" : searchIndex.user_id} onChange={searchHandle}/>
                            </div>
                            <div className="search-index-row">
                                <span>연구과제명</span>
                                <input type="text" name="pjt_nm" value={searchIndex.pjt_nm === undefined ? "" : searchIndex.pjt_nm} onChange={searchHandle}/>
                            </div>
                        </div>
                        <div className="search-btn">
                            <button className="btn btn-default btn-search mr10" onClick={userSearch}>검색</button>
                            <button className="btn btn-default btn-reset" title="초기화" onClick={userSearchReset}><FontAwesomeIcon icon={faUndo} /></button>
                        </div>
                    </div>
                    <div className="btn-area">
                        <button className="btn btn-default btn-primary btn-add" onClick={userAdd}>등록</button>
                    </div>
                    <Table option={tableOption} searchOption={searchIndex} refreshTokken={tableRefresh} />
                </div>
            )}
            <Modal
                isOpen={modalToggle}
                onClose={() => {setModalToggle(false);formA.reset();}}
                header={modalToggle === 'add' ? <div>사용자 등록</div> : <div>사용자 수정</div>}
                body={
                    <form className="formA">
                        {modalToggle === 'add' ? (
                            <>
                                <div className="modal-content-row eir28">
                                    <span className="detail-col">아이디</span>
                                    <input type="text" name="user_id" className="detail-info" {...formA.register("user_id")}/>
                                </div>
                                <div className="modal-content-row eir28">
                                    <span className="detail-col">성명</span>
                                    <input type="text" name="user_nm" className="detail-info" {...formA.register("user_nm")}/>
                                </div>
                                <div className="modal-content-row eir28">
                                    <span className="detail-col">권한</span>
                                    <select name="role_cd" {...formA.register("role_cd")}>
                                        <option value="0000000001">운영관리자</option>
                                        <option value="0000000002">사용자</option>
                                    </select>
                                </div>
                                <div className="modal-content-row eir28">
                                    <span className="detail-col">부서</span>
                                    <input type="text" name="dept_nm" onClick={deptPopup} className="detail-info" readOnly={true} {...formA.register("dept_nm")}/>
                                    <input type="hidden" name="dept_cd" className="detail-info" readOnly={true} {...formA.register("dept_cd")}/>
                                </div>
                            </>) : (selectedUser !== null &&
                            <>
                                <div className="modal-content-row eir28">
                                    <span className="detail-col">아이디</span>
                                    <input type="text" name="user_id" value={selectedUser.user_id} className="detail-info" readOnly={true} {...formA.register("user_id")}/>
                                </div>
                                <div className="modal-content-row eir28">
                                    <span className="detail-col">성명</span>
                                    <input type="text" name="user_nm" defaultValue={selectedUser.user_nm} className="detail-info" {...formA.register("user_nm")}/>
                                </div>
                                <div className="modal-content-row eir28">
                                    <span className="detail-col">권한</span>
                                    <select name="role_cd" defaultValue={selectedUser.role_cd} {...formA.register("role_cd")}>
                                        <option value="0000000001">운영관리자</option>
                                        <option value="0000000002">사용자</option>
                                    </select>
                                </div>
                                <div className="modal-content-row eir28">
                                    <span className="detail-col">부서</span>
                                    <input type="text" name="dept_nm" onClick={deptPopup} defaultValue={selectedUser.dept_nm} className="detail-info" readOnly={true} {...formA.register("dept_nm")}/>
                                    <input type="hidden" name="dept_cd" defaultValue={selectedUser.dept_cd} className="detail-info" readOnly={true} {...formA.register("dept_cd")}/>
                                </div>
                            </>)
                        }
                    </form>
                }
                footer={
                    <div className="btn-area tar">
                        <button className="btn btn-default btn-primary btn-save mr5" onClick={(e) => deptSave(e, modalToggle)}>저장</button>
                        <button className="btn btn-default btn-cancle" onClick={() => {setModalToggle(false);formA.reset();}}>취소</button>
                    </div>
                }
            ></Modal>
        </div>
    );
};

export default OpmsUser;