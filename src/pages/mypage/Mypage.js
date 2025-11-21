import React, { useState, useEffect, useContext} from 'react';
import {commonApiGET, commonApiPOST} from "../../api/commonApi";
import AuthContext from "../../context/AuthContext";
import {useForm} from "react-hook-form";
import {aiPopup} from "../../component/Popup";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faSearch} from "@fortawesome/free-solid-svg-icons";
import Modal from "../../component/Modal";

const Mypage = () => {
    const {user, setUser} = useContext(AuthContext);
    const [editable, setEditable] = useState(false);
    const formA = useForm({mode: "onChange", defaultValues: {useYn: "Y"}});

    const [modalToggle, setModalToggle] = useState(false); //모달창 오픈 여부
    const formPass = useForm({mode: "onChange", defaultValues: {}});

    const userInfoModify = () => {
        setEditable(true);
    }

    const userInfoModifyCancle = () => {
        setEditable(false);
    }

    const userInfoModifySave = async (e) =>{
        e.preventDefault();
        const isValid = await formA.trigger(); // formA 필드 유효성 검사
        if (isValid) {
            const userData = formA.getValues(); // formA 필드 데이터
            userData.user_mngt_no = user.user_mngt_no;
            try {
                const response = await commonApiPOST('/user/modify', userData);
                const data = response.data;
                const updateInfo = data.updateInfo;
                setUser(updateInfo);
                alert(data.message);
            } catch (error) {
                console.error("!!!!! ERROR USER MODIFY !!!!! ", error);
            }
            setEditable(false);
        }
    }

    //사용자 정보 수정 - 부서선택 팝업
    const deptPopup = (e) => {
        e.preventDefault();
        var view = 'DeptPopup';
        var settings = {width : 500, height : 600, center : 1, resizable : 0};

        var winObj = aiPopup.open(view, settings,function(popData) {
            if (popData) {
                formA.setValue('dept_cd', popData.id);
                formA.setValue('dept_nm', popData.label);
            }
        },'DeptPopup');
    }

    const userPasswordModify = async (e) => {
        e.preventDefault();
        const isValid = await formPass.trigger(); // formA 필드 유효성 검사
        if (isValid) {
            const userData = formPass.getValues();
            userData.user_mngt_no = user.user_mngt_no;
            try {
                const response = await commonApiPOST('/user/password/modify', userData);
                const data = response.data;
                alert(data.message);
                formPass.reset();
                setModalToggle(false);
            } catch (error) {
                console.error("!!!!! ERROR USER MODIFY !!!!! ", error);
            }
        }
    }

    return (
        <div className="content-body">
            <div className="box_area">
                <h3 className="subtitle">내 정보</h3>
                <div className="content-inner-top-btn tar">
                    <button className="btn_type3" onClick={()=>setModalToggle(true)}>비밀번호 변경</button>
                    {!editable && <button className="btn_type1" onClick={userInfoModify}>수정</button>}
                    {editable && <button className="btn_type1" onClick={(e) => userInfoModifySave(e)}>저장</button>}
                    {editable && <button className="btn_type2" onClick={userInfoModifyCancle}>취소</button>}
                </div>
            </div>
            <div className="content-inner-body">
                <form className="formA">
                    <table className="board_view_area">
                        <colgroup>
                            <col width={"13%"} />
                            <col width={"37%"} />
                            <col width={"13%"} />
                            <col width={"37%"} />
                        </colgroup>
                        <tbody>
                        <tr>
                            <th>이름</th>
                            <td>
                                <input type="text" name="user_nm" defaultValue={user && user.user_nm} readOnly={!editable} {...formA.register("user_nm")}/>
                            </td>
                            <th>아이디</th>
                            <td>
                                <input type="text"name="user_id" defaultValue={user && user.user_id} readOnly={!editable} {...formA.register("user_id")}/>
                            </td>
                        </tr>
                        <tr>
                            <th>권한</th>
                            <td>
                                {editable ?
                                    <>
                                        <select name="role_cd" defaultValue={user && user.role_cd} {...formA.register("role_cd")}>
                                            <option value="0000000001">운영관리자</option>
                                            <option value="0000000002">사용자</option>
                                        </select>
                                    </>
                                    :
                                    <input type="text" defaultValue={user && user.role_desc} readOnly="true"/>
                                }
                            </td>
                            <th>부서</th>
                            <td>
                                {editable ?
                                    <>
                                        <input type="text" name="dept_nm" className="detail-info" readOnly={true} {...formA.register("dept_nm")}/>
                                        <input type="hidden" name="dept_cd" defaultValue={user.dept_cd} className="detail-info" readOnly={true} {...formA.register("dept_cd")}/>
                                        <button className="btn btn-default enter-index-pop" onClick={(e)=>deptPopup(e)}><FontAwesomeIcon icon={faSearch} /></button>
                                    </>
                                    :
                                    <input type="text" defaultValue={user && user.dept_nm} readOnly="true"/>
                                }
                            </td>
                        </tr>
                        <tr>
                            <th>최근목록 설정</th>
                            <td>
                                {editable ?
                                    <select name="dash_recent" defaultValue={user.dash_recent} {...formA.register("dash_recent")}>
                                        <option value="1W">1주</option>
                                        <option value="1M">1개월</option>
                                        <option value="3M">3개월</option>
                                    </select>
                                    :
                                    <input type="text" defaultValue={user && user.dash_recent} readOnly="true"/>
                                }
                            </td>
                            <th></th>
                            <td></td>
                        </tr>
                        </tbody>
                    </table>
                </form>
            </div>

            <Modal
                isOpen={modalToggle}
                onClose={() => {setModalToggle(false);formPass.reset();}}
                header={<div>비밀번호 변경</div>}
                body={
                    <form className="formPass">
                        <div className="enter-index">
                            <div className="enter-index-row eir28">
                                <span className="enter-index-col">현재비밀번호</span>
                                <input type="password" name="old_pass" className="enter-index-input" {...formPass.register("old_pass")}/>
                            </div>
                            <div className="enter-index-row eir28">
                                <span className="enter-index-col">새 비밀번호</span>
                                <input type="password" name="new_pass" className="enter-index-input" {...formPass.register("new_pass")}/>
                            </div>
                            <div className="enter-index-row eir28">
                                <span className="enter-index-col">새 비밀번호 확인</span>
                                <input type="password" name="new_pass_confirm" className="enter-index-input" {...formPass.register("new_pass_confirm")}/>
                            </div>
                        </div>
                    </form>
                }
                footer={
                    <div className="btn_area_right">
                        <button className="btn_type1 mr5" onClick={(e) => userPasswordModify(e)}>저장</button>
                        <button className="btn_type2" onClick={() => {setModalToggle(false); formPass.reset();}}>취소</button>
                    </div>
                }
            />

        </div>
    );
};

export default Mypage;