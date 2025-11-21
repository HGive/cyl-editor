import React, {useEffect, useState} from 'react';
import TreeView from '../../component/TreeView';
import {commonApiPOST, commonApiGET} from "../../api/commonApi";
import Modal from "../../component/Modal";
import {useForm} from "react-hook-form";
import {aiPopup} from "../../component/Popup";
import {Dialog} from "../../component/Dialog";
import Radio from "../../component/Radio";

const DeptInfo = (props) => {
    const selectedNode = props.selectedNode;
    const [deptForm, setDeptForm] = useState({}); //선택된 부서정보
    const setData = props.setData; //tree 데이터
    const [modalToggle, setModalToggle] = useState(false); //모달창 오픈 여부
    const formA = useForm({mode: "onChange", defaultValues: {useYn: "Y"}});

    useEffect(() => {
        setDeptForm(selectedNode);
    }, [selectedNode]);

    // 부서 추가 및 수정
    const deptSave = async (e, mode) => {
        e.preventDefault();
        const isValid = await formA.trigger(); // formA 필드 유효성 검사
        if (isValid) {
            const deptData = formA.getValues(); // formA 필드 데이터
            try {
                let response;
                if(mode === 'add'){
                    response = await commonApiPOST('/opms/dept/save', deptData);
                } else {
                    response = await commonApiPOST('/opms/dept/modify', deptData);
                    if(deptData.useYn === 'Y'){
                        setDeptForm({
                            id: deptData.dept_cd,
                            label: deptData.dept_nm,
                            parent_id: deptData.upper_cd,
                            parent_nm: deptData.upper_nm});
                    } else {
                        setDeptForm({});
                    }
                }
                formA.reset();
                setModalToggle(false);
                const treeData = response.data.list.map(item => ({
                    id: item.dept_cd,
                    label: item.dept_nm,
                    parent_id: item.upper_cd,
                    parent_nm: item.upper_nm
                }));
                setData(treeData);
            } catch (error) {
                console.error("!!!!! ERROR USER SAVE !!!!! ", error);
            }

        }
    }

    // 부서 삭제
    const deptDelete = () => {
        const deptData = {dept_cd : deptForm.id};
        try {
            var options = {icon: 'warning',
                title: '알림',
                text: '선택한 부서를 삭제하시겠습니까?',
            };
            Dialog.confirm(options,async function() {
                const response = await commonApiPOST('/opms/dept/delete', deptData);
                setDeptForm({});
                const treeData = response.data.list.map(item => ({
                    id: item.dept_cd,
                    label: item.dept_nm,
                    parent_id: item.upper_cd,
                    parent_nm: item.upper_nm
                }));
                setData(treeData);
            });
        } catch (error) {
            console.error("!!!!! ERROR USER SAVE !!!!! ", error);
        }

    }

    const deptPopup = () => {
        var view = 'DeptPopup';
        var settings = {width : 500, height : 600, center : 1, resizable : 0};

        var winObj = aiPopup.open(view, settings,function(popData) {
            if (popData) {
                formA.setValue('upper_cd', popData.id);
                formA.setValue('upper_nm', popData.label);
            }
        },'DeptPopup');
    }

    return(
        <div style={{ marginTop: '1rem' }}>
            <strong>부서 정보</strong>
            <div>부서명 : {deptForm.label}</div>
            <div>상위부서 : {deptForm.parent_nm}</div>

            <button className="dept_add" onClick={() => setModalToggle("add")}>부서추가</button>
            <button className="dept_update" onClick={() => setModalToggle("update")}>부서수정</button>
            <button className="dept_delete" onClick={deptDelete}>부서삭제</button>
            <Modal
                isOpen={modalToggle}
                onClose={() => {setModalToggle(false);
                    formA.reset();}}
                header={modalToggle === "add" ? <div>부서 추가</div> : <div>부서 수정</div>}
                body={
                    <form className="formA">
                        {modalToggle === "add" ?
                            //부서추가
                            (<> 
                                <div className="enter-index">
                                    <div className="enter-index-row eir28">
                                        <span className="enter-index-col">상위부서</span>
                                        <input type="hidden" name="upper_cd" value={deptForm.id} className="enter-index-input" readOnly={true} {...formA.register("upper_cd")}/>
                                        <input type="text" name="upper_nm" value={deptForm.label} className="enter-index-input" readOnly={true} {...formA.register("upper_nm")}/>
                                    </div>
                                    <div className="enter-index-row eir28">
                                        <span className="enter-index-col">부서명</span>
                                        <input type="text" name="dept_nm" className="enter-index-input" {...formA.register("dept_nm")}/>
                                    </div>
                                </div>
                            </>) :
                            //부서수정
                            (<>
                                <input type="hidden" name="dept_cd" value={deptForm.id} className="enter-index-input" {...formA.register("dept_cd")}/>
                                <div className="enter-index">
                                    <div className="enter-index-row eir28">
                                        <span className="enter-index-col">상위부서</span>
                                        <input type="hidden" name="upper_cd" onClick={deptPopup} value={deptForm.parent_id} className="enter-index-input" readOnly={true} {...formA.register("upper_cd")}/>
                                        <input type="text" name="upper_nm" onClick={deptPopup} value={deptForm.parent_nm} className="enter-index-input" readOnly={true} {...formA.register("upper_nm")}/>
                                    </div>
                                    <div className="enter-index-row eir28">
                                        <span className="enter-index-col">부서명</span>
                                        <input type="text" name="dept_nm" defaultValue={deptForm.label} className="enter-index-input" {...formA.register("dept_nm")}/>
                                    </div>
                                    <div className="enter-index-row eir28">
                                        <span className="enter-index-col">사용여부</span>
                                        <label>
                                            <input type="radio" value="Y" {...formA.register('useYn')}/>
                                            <span>사용</span>
                                        </label>
                                        <label>
                                            <input type="radio" value="N" {...formA.register('useYn')}/>
                                            <span>미사용</span>
                                        </label>
                                    </div>
                                </div>
                            </>)}
                    </form>
                }
                footer={
                    <div className="btn-area">
                        <button className="btn btn-default btn-cancle" onClick={() => {setModalToggle(false); formA.reset();}}>취소</button>
                        <button className="btn btn-default btn-save" onClick={(e) => deptSave(e, modalToggle)}>저장</button>
                    </div>
                }
            />
        </div>
    );
}

const TestTree = () => {
    const [data, setData] = useState([{"id": null, "label": null, "parent_id": null, "parent_nm": null}]); //조직도 tree 데이터 (id: 코드값, label: 이름, parent_id: 상위코드)
    const [selectedNode, setSelectedNode] = useState(null); //선택된 node

    const handleNodeSelect = (node) => {
        setSelectedNode(node);
    };

    useEffect(()=> {
        const userData = async () => {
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
                console.error("!!!!! ERROR USER SAVE !!!!! ", error);
            }
        }

        userData();
    }, []);

    return (
        <div style={{ padding: '20px' }}>
            <h2>조직도</h2>
            <TreeView data={data} onNodeSelect={handleNodeSelect} />
            {selectedNode !== null && (
                <DeptInfo selectedNode={selectedNode} setData={setData}/>
            )}
        </div>
    );
}

export default TestTree;