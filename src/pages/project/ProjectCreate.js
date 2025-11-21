import {useState} from "react";
import {useNavigate} from "react-router";
import {faSearch} from '@fortawesome/free-solid-svg-icons';

import Radio from "../../component/Radio";
import {commonApiPOST} from "../../api/commonApi";
import { useForm } from "react-hook-form";
import FormErrorMessage, {validationRules} from "../../component/ValidationRules";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {aiPopup} from "../../component/Popup";

import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { format } from "date-fns";

const ProjectCreate = () =>{
    // useForm 훅을 사용하여 formA 전용 폼 상태 및 메서드를 초기화
    // - register: input 필드 등록
    // - handleSubmit: 제출 핸들러
    // - setValue, getValues, watch 등 다양한 폼 제어 함수 포함
    // - validationRules.js 내 설정 참고
    const formA = useForm({mode: "onChange"});

    const radio = [
        {value:"P", label:"대기"},
        {value:"D", label:"수행중"}
    ];
    const [pjtStatus, setPjtStatus] = useState("P");
    const [pjtMembers, setPjtMembers] = useState({});
    const [startDate, setStartDate] = useState(null);
    const [endDate, setEndDate] = useState(null);

    const navigate = useNavigate();
    const projectCreateCancel = (e) => {
        e.preventDefault();
        navigate("/project");
    }

    const projectSave = async (e) => {
        e.preventDefault();
        const isValid = await formA.trigger(); // formA 필드 유효성 검사
        if (isValid) {
            const formData = formA.getValues(); // formA 필드 데이터
            const updateFormData = {
                ...formData,
                pjt_st_dt : format(startDate, "yyyy-MM-dd"),
                pjt_ed_dt : format(endDate, "yyyy-MM-dd"),
                pjt_owner : pjtMembers.owner.mngt_no,
                pjt_members : pjtMembers.members.mngt_no
            }
            console.log("updateFormData",updateFormData);
            try {
                const response = await commonApiPOST('/project/save', updateFormData);
                const data = response.data;
                if (data.result) {
                    alert(data.message);
                    navigate("/project");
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

    const popSelectMember = (e, name) => {
        e.preventDefault();
        userPopup(name);
    }

    const userPopup = (name) => {
        const view = 'UserPopup';
        const settings = {width : 700, height : 620, center : 1, resizable : 0};
        //팝업창 전송 데이터 페이지별 설정
        const postData = {

        };

        const winObj = aiPopup.open(view, settings,function(callBackData) {
            if (callBackData.length > 0) {
                if (name === 'pjt_member_owner') {
                    const owner = {name : callBackData[0].user_nm, mngt_no : callBackData[0].user_mngt_no};
                    setPjtMembers((prevData)=>({
                        ...prevData,
                        owner : owner
                    }));
                } else {
                    const names = callBackData.map(user=>user.user_nm).join(', ');
                    const mngts = callBackData.map(user=>user.user_mngt_no).join(',');
                    const members = {name : names, mngt_no : mngts};
                    setPjtMembers((prevData)=>({
                        ...prevData,
                        members : members
                    }));
                }
            }
        },'UserPopup', postData);
    }

    return (
        <div className="content-body">
            <div className="box_area">
                <h3 className="subtitle">연구과제 등록</h3>
            </div>

            <form id="project-form" className="create-form project-create-form">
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
                                <th>연구과제번호</th>
                                <td>
                                    <input type="text" name="pjt_id" className="enter-index-input" {...formA.register("pjt_id", validationRules.prjId)} />
                                </td>
                                <th>연구과제명</th>
                                <td>
                                    <input type="text" name="pjt_nm" className="enter-index-input" {...formA.register("pjt_nm")}/>
                                </td>
                            </tr>
                            <tr>
                                <th>연구기간</th>
                                <td>
                                    <div className="enter-index-input">
                                        <DatePicker
                                            selected={startDate}
                                            onChange={(date) => {
                                                setStartDate(date);
                                                if (endDate && date > endDate) {
                                                    setEndDate(null); // 시작일이 종료일보다 늦으면 초기화
                                                }
                                            }}
                                            selectsStart
                                            startDate={startDate}
                                            endDate={endDate}
                                            dateFormat="yyyy-MM-dd"
                                            placeholderText="시작일 선택"
                                        />
                                        ~
                                        <DatePicker
                                            selected={endDate}
                                            onChange={(date) => setEndDate(date)}
                                            selectsEnd
                                            startDate={startDate}
                                            endDate={endDate}
                                            minDate={startDate}
                                            dateFormat="yyyy-MM-dd"
                                            placeholderText="날짜를 선택하세요"
                                        />
                                    </div>
                                </td>
                                <th>상태</th>
                                <td>
                                    <Radio name="pjt_status" options={radio} selectedValue={pjtStatus} register={formA.register("pjt_status", {onChange : (e) => {setPjtStatus(e.target.value);}})} ></Radio>
                                </td>
                            </tr>
                            <tr>
                                <th>연구책임자</th>
                                <td>
                                    <input type="text" name="pjt_member_owner" className="enter-index-display" value={pjtMembers.owner && pjtMembers.owner.name} readOnly/>
                                    <button className="btn btn-default enter-index-pop" onClick={(e)=> popSelectMember(e,'pjt_member_owner')}><FontAwesomeIcon icon={faSearch} /></button>
                                </td>
                                <th>연구참여자</th>
                                <td>
                                    <input type="text" name="pjt_members" className="enter-index-display" value={pjtMembers.members && pjtMembers.members.name} readOnly/>
                                    <button className="btn btn-default enter-index-pop" onClick={(e)=> popSelectMember(e,'pjt_members')}><FontAwesomeIcon icon={faSearch} /></button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div className="btn_area">
                    <button className="btn_type1" onClick={projectSave}>저장</button>
                    <button className="btn_type2" onClick={projectCreateCancel}>취소</button>
                </div>
            </form>
        </div>
    )
}

export default ProjectCreate;