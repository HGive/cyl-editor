import {useState, useContext} from "react";
import { useLocation } from 'react-router-dom';
import {useNavigate} from "react-router";
import {commonApiPOST} from "../../api/commonApi";
import {Dialog} from "../../component/Dialog";
import AuthContext from "../../context/AuthContext";

const ProjectDetail = () =>{
    const location = useLocation();
    const [detail, setDetail] = useState(location.state);
    const { user } = useContext(AuthContext);

    const navigate = useNavigate();
    const projectList = (e) => {
        e.preventDefault();
        navigate("/project");
    }

    const projectModify = (e) => {
        e.preventDefault();
        navigate("/project/modify", {state : detail});
    }


    const projectDelete = (e) => {
        e.preventDefault();

        const projectDeleteProc = async () => {
            const projectData = {
                pjt_cd : detail.pjt_cd,
            }
            try {
                const response = await commonApiPOST('/project/delete', projectData);
                const data = response.data;
                if (data.result) {
                    Dialog.alert({icon: 'success', title: '연구과제 삭제 완료', text: data.message}, ()=>{navigate("/project")});
                } else {
                    Dialog.alert({icon: 'error', title: '연구과제 삭제 실패', text: data.message});
                }
            } catch (error) {
                console.error("!!!!! ERROR PROJECT DELETE !!!!! ", error);
            }
        }

        const options = {icon: 'question',
            title: '연구과제삭제',
            text: '연구과제 삭제 후 되돌릴 수 없습니다. 그래도 삭제 하시겠습니까?',
        };

        Dialog.confirm(options, projectDeleteProc);
    }

    return (
        <div className="content-body">
            <div className="box_area">
                <h3 className="subtitle">연구과제 상세</h3>
                <div className="content-inner-top-btn tar">
                    {user.user_mngt_no === detail.pjt_owner && (
                        <>
                            <button className="btn_type1" onClick={projectModify}>수정</button>
                            <button className="btn_type3" onClick={projectDelete}>삭제</button>
                        </>
                    )}
                    <button className="btn_type2" onClick={projectList}>목록</button>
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
                            <th>연구과제번호</th>
                            <td>{detail.pjt_id}</td>
                            <th>연구과제명</th>
                            <td>{detail.pjt_nm}</td>
                        </tr>
                        <tr>
                            <th>연구기간</th>
                            <td>{detail.pjt_st_dt} ~ {detail.pjt_ed_dt}</td>
                            <th>상태</th>
                            <td>{detail.pjt_status === 'P' ? '대기' : '수행중'}</td>
                        </tr>
                        <tr>
                            <th>연구책임자</th>
                            <td>{detail.pjt_owner_nm}</td>
                            <th>연구참여자</th>
                            <td>{detail.pjt_members_nm}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default ProjectDetail;