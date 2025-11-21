import React, {useContext, useState} from "react";
import { useLocation } from 'react-router-dom';
import {useNavigate} from "react-router";
import {commonApiPOST} from "../../api/commonApi";
import {Dialog} from "../../component/Dialog";
import AuthContext from "../../context/AuthContext";

const SupportDetail = () =>{
    const location = useLocation();
    const [detail, setDetail] = useState(location.state);
    const { user } = useContext(AuthContext);

    const navigate = useNavigate();
    const supportList = (e) => {
        e.preventDefault();
        navigate("/support", { state: { refresh: true } });
    }

    const supportModify = (e) => {
        e.preventDefault();
        navigate("/support/modify", {state : detail});
    }

    const supportDelete = (e) => {
        e.preventDefault();

        const supportDeleteProc = async () => {
            const supportData = {
                wr_seq : detail.wr_seq,
            }
            try {
                const response = await commonApiPOST('/support/boardWrite/delete', supportData);
                const data = response.data;
                if (data.result) {
                    Dialog.alert({icon: 'success', title: '삭제 완료', text: data.message}, ()=>{navigate("/support")});
                } else {
                    Dialog.alert({icon: 'error', title: '삭제 실패', text: data.message});
                }
            } catch (error) {
                console.error("!!!!! ERROR SUPPORT DELETE !!!!! ", error);
            }
        }

        const options = {icon: 'question',
            title: '게시글 삭제',
            text: '삭제 후 되돌릴 수 없습니다. 그래도 삭제 하시겠습니까?',
        };

        Dialog.confirm(options, supportDeleteProc);
    }

    return (
        <div className="content-body">
            <div className="box_area">
                <h3 className="subtitle">{detail.wr_subject}</h3>
                <div className="content-inner-top-btn tar">
                    { user.user_mngt_no === detail.modify_emp_mno &&(
                        <>
                            <button className="btn_type1" onClick={supportModify}>수정</button>
                            <button className="btn_type3" onClick={supportDelete}>삭제</button>
                        </>
                    )}
                    <button className="btn_type2" onClick={supportList}>목록</button>
                </div>
            </div>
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
                            <td>{detail.wr_subject}</td>
                            <th>작성자</th>
                            <td>{detail.modify_emp_nm}</td>
                        </tr>
                        <tr>
                            <th>작성일</th>
                            <td>{detail.dis_modify_dt}</td>
                            <th>조회수</th>
                            <td>{detail.wr_hit}</td>
                        </tr>
                        <tr>
                            <th>내용</th>
                            <td colspan="3"><textarea value={detail.wr_content} readOnly/></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default SupportDetail;