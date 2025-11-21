import React, {useContext, useState} from "react";
import {useLocation, useNavigate} from "react-router";
import {commonApiPOST} from "../../api/commonApi";
import { useForm } from "react-hook-form";
import "react-datepicker/dist/react-datepicker.css";
import AuthContext from "../../context/AuthContext";
import LoadingContext from "../../context/LoadingContext";


const SupportCreate = () =>{
    // useForm 훅을 사용하여 formA 전용 폼 상태 및 메서드를 초기화
    // - register: input 필드 등록
    // - handleSubmit: 제출 핸들러
    // - setValue, getValues, watch 등 다양한 폼 제어 함수 포함
    // - validationRules.js 내 설정 참고
    const formA = useForm({mode: "onChange"});

    const location = useLocation();
    const board_cd = location.state?.board_cd;
    const board_nm = location.state?.board_nm;

    const navigate = useNavigate();
    const supportCreateCancel = (e) => {
        e.preventDefault();
        navigate("/support");
    }
    const { user } = useContext(AuthContext);
    const { showLoading, hideLoading } = useContext(LoadingContext); // 로딩오버레이

    const supportSave = async (e) => {
        e.preventDefault();
        const isValid = await formA.trigger(); // formA 필드 유효성 검사
        if (isValid) {
            const formData = formA.getValues(); // formA 필드 데이터
            const updateFormData = {
                ...formData,
                create_emp_mno : user.user_mngt_no,
                board_cd : board_cd
            };

            console.log("updateFormData",updateFormData);
            try {
                showLoading(); // 로딩보이기
                const response = await commonApiPOST('/support/boardWrite/save', updateFormData);
                hideLoading();
                const data = response.data;
                if (data.result) {
                    alert(data.message);
                    navigate("/support");
                } else {
                    alert(data.message);
                }
            } catch (error) {
                hideLoading(); // 로딩숨기기
                console.error("!!!!! ERROR SUPPORT SAVE !!!!! ", error);
            }
        } else {
            console.log("유효성 실패")
        }
    }

    return (
        <div className="content-body">
            <div className="box_area">
                <h3 className="subtitle">게시글 작성 - {board_nm}</h3>
            </div>
            <form id="project-modify-form" className="create-form support-modify-form">
                <div className="content-inner-body">
                    <table className="board_view_area">
                        <colgroup>
                            <col width={"13%"} />
                            <col width={"37%"} />
                            <col width={"13%"} />
                            <col width={"37%"} />
                        </colgroup><tbody>
                            <tr>
                                <th>제목</th>
                                <td>
                                    <input type="text" name="wr_subject" className="enter-index-input" {...formA.register("wr_subject", { required: true })}/>
                                </td>
                                <th>작성자 </th>
                                <td>{user.user_nm}</td>
                            </tr>
                            <tr>
                                <th>내용</th>
                                <td colspan="3"> <textarea {...formA.register("wr_content", { required: true })}/></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div className="btn_area">
                    <button className="btn_type1" onClick={supportSave}>저장</button>
                    <button className="btn_type2" onClick={supportCreateCancel}>취소</button>
                </div>
            </form>
        </div>
    )
}

export default SupportCreate;