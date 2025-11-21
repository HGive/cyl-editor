import React, {useState} from "react";
import {useNavigate} from "react-router";
import {commonApiPOST} from "../../api/commonApi";
import { useForm } from "react-hook-form";
import FormErrorMessage, {validationRules} from "../../component/ValidationRules";
import {useLocation} from "react-router-dom";
import "react-datepicker/dist/react-datepicker.css";


const SupportModify = () =>{
    const location = useLocation();
    const [detail, setDetail] = useState(location.state);

    const formA = useForm({mode: "onChange"});

    const navigate = useNavigate();
    const supportModifyCancel = (e) => {
        e.preventDefault();
        navigate("/support/detail", {state : detail});
    }

    const supportSave = async (e) => {
        e.preventDefault();
        const isValid = await formA.trigger(); // formA 필드 유효성 검사
        if (isValid) {
            const formData = formA.getValues(); // formA 필드 데이터
            const updateFormData = {
                ...formData,
                wr_seq : detail.wr_seq,
                wr_hit : detail.wr_hit,
                dis_modify_dt : detail.dis_modify_dt,
                modify_emp_nm : detail.modify_emp_nm
            }
            console.log("updateFormData",updateFormData);
            try {
                const response = await commonApiPOST('/support/boardWrite/modify', updateFormData);
                const data = response.data;
                if (data.result) {
                    alert(data.message);
                    navigate("/support");
                } else {
                    alert(data.message);
                }
            } catch (error) {
                console.error("!!!!! ERROR SUPPORT MODIFY !!!!! ", error);
            }
        } else {
            console.log("유효성 실패")
        }
    }



    return (
        <div className="content-body">
            <div className="box_area">
                <h3 className="subtitle">게시글 수정</h3>
            </div>
            <form id="project-modify-form" className="create-form support-modify-form">
                <div className="content-inner-body">
                    <table className="board_view_area">
                        <colgroup>
                            <col width={"13%"} />
                            <col width={"37%"} />
                            <col width={"13%"} />
                            <col width={"37%"} />
                        </colgroup>
                        <tbody>
                            <tr>
                                <th>제목</th>
                                <td>
                                    <input type="text" name="wr_subject" className="enter-index-input" defaultValue={detail.wr_subject}  {...formA.register("wr_subject", { required: true })}/>
                                </td>
                                <th>작성자</th>
                                <td>{detail.modify_emp_nm}</td>
                            </tr>
                            <tr>
                                <th>내용</th>
                                <td colspan="3"> <textarea defaultValue={detail.wr_content} {...formA.register("wr_content", { required: true })}/></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div className="btn_area">
                    <button className="btn_type1" onClick={supportSave}>저장</button>
                    <button className="btn_type2" onClick={supportModifyCancel}>취소</button>
                </div>
            </form>
        </div>
    )
}

export default SupportModify;