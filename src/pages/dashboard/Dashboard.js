import "../../layout/css/dashboard.css"

import { useState, useEffect } from "react"
import { commonApiGET } from "../../api/commonApi";
import { CommonButton } from "../../component/Icon";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router";

const Dashboard = () => {
    const [countData, setCountData] = useState({});
    const [projectList, setProjectList] = useState([]);
    const [writingPageList, setWritingPageList] = useState([]);
    const [approvalPageList, setApprovalPageList] = useState([]);
    const [sharedPageList, setSharedPageList] = useState([]);

    const getDashData = async () => {
        const response = await commonApiGET("/dashboard/dashdata");
        //참여중인연구과제
        setProjectList(response.projectList);
        setWritingPageList(response.writingPageList);
        setApprovalPageList(response.approvalPageList);
        setSharedPageList(response.shareApprovalPageList);

        setCountData((prevData) => ({
            ...prevData,
            projectCnt: response.projectCnt,
            writingPageCnt: response.writingPageCnt,
            checkCompleteCnt: response.checkCompleteCnt,
            checkReturnCnt: response.checkReturnCnt,
            shareCompleteCnt: response.shareCompleteCnt,
            shareReturnCnt: response.shareReturnCnt
        }))
    }

    const navigate = useNavigate();
    const projectDetail = async (pjt_cd) => {
        const params = { pjt_cd: pjt_cd };
        const projectInfo = await commonApiGET('/project/info', params);
        navigate("/project/detail", { state: projectInfo });
    }

    const pageDetail = async (note_cd, page_cd) => {
        const params = { note_cd: note_cd, page_cd: page_cd };
        const notePageInfo = await commonApiGET('/note/info', params);
        navigate("/note/detail", { state: notePageInfo });
    }

    useEffect(() => {
        getDashData();
    }, []);

    return (
        <div className="dash_main_wrap">

            <div className="dash_main_visual">
                <ul className="dash_count">
                    <li>
                        <div>
                            <p className="dc_title">참여 중인 연구과제</p>
                            <span className="dc_con">{countData && countData.projectCnt && countData.projectCnt}</span>
                        </div>
                    </li>
                    <li>
                        <div>
                            <p className="dc_title">작성 중인 페이지</p>
                            <span className="dc_con">{countData && countData.writingPageCnt && countData.writingPageCnt}</span>
                        </div>
                    </li>
                    <li>
                        <div>
                            <p className="dc_title">점검 완료받은 페이지</p>
                            <span className="dc_con">{countData && countData.checkCompleteCnt && countData.checkCompleteCnt}</span>
                        </div>
                    </li>
                    <li>
                        <div>
                            <p className="dc_title">점검 반려받은 페이지</p>
                            <span className="dc_con">{countData && countData.checkReturnCnt && countData.checkReturnCnt}</span>
                        </div>
                    </li>
                    <li>
                        <div>
                            <p className="dc_title">공람 승인받은 페이지</p>
                            <span className="dc_con">{countData && countData.shareCompleteCnt && countData.shareCompleteCnt}</span>
                        </div>
                    </li>
                    <li>
                        <div>
                            <p className="dc_title">공람 반려받은 페이지</p>
                            <span className="dc_con">{countData && countData.shareReturnCnt && countData.shareReturnCnt}</span>
                        </div>
                    </li>
                </ul>
                <div className="dashnote_box">
                    <div className="dashnote_tab_wrap">
                        <ul className="dashnote_tab">
                            <li className="over">Recent Note</li>
                            <li>Recently Closed</li>
                        </ul>
                        <div className="dashnote_tab_btnarea">
                            <a className="dtbtn" href={""}><i className="icon_dash icon_dash_file"></i>파일업로드</a>
                            <a className="dtbtn" href={""}><i className="icon_dash icon_dash_note"></i>노트 작성</a>
                            <a className="dtbtn" href={""}><i className="icon_dash icon_dash_weboffice"></i>웹오피스 작성</a>
                            <a className="dtbtn" href={""}><i className="icon_dash icon_dash_ai"></i>A.I 작성</a>
                        </div>
                    </div>
                    <div className="dashnote_con_wrap">
                        <div className="dashnote_con over">
                            <ul className="dashnote_con_list">
                                <li>
                                    <a href={""}>
                                        <p className="dntc_label">웹오피스작성</p>
                                        <p className="dntc_title">실험연구노트</p>
                                        <ul className="dntc_list">
                                            <li>연구과제명:개인용 연구과제</li>
                                            <li>노트명:실험연구노트</li>
                                            <li>작성자:김연구</li>
                                            <li>작성일자:2025-07-15 10:15:41</li>
                                        </ul>
                                    </a>
                                </li>
                                <li>
                                    <a href={""}>
                                        <p className="dntc_label">파일업로드</p>
                                        <p className="dntc_title">실험연구노트</p>
                                        <ul className="dntc_list">
                                            <li>연구과제명:개인용 연구과제</li>
                                            <li>노트명:실험연구노트</li>
                                            <li>작성자:김연구</li>
                                            <li>작성일자:2025-07-15 10:15:41</li>
                                        </ul>
                                    </a>
                                </li>
                                <li>
                                    <a href={""}>
                                        <p className="dntc_label">노트 작성</p>
                                        <p className="dntc_title">실험연구노트</p>
                                        <ul className="dntc_list">
                                            <li>연구과제명:개인용 연구과제</li>
                                            <li>노트명:실험연구노트</li>
                                            <li>작성자:김연구</li>
                                            <li>작성일자:2025-07-15 10:15:41</li>
                                        </ul>
                                    </a>
                                </li>
                            </ul>
                        </div>
                        <div className="dashnote_con">
                            <ul className="dashnote_con_list">
                                <li>
                                    <a href={""}>
                                        <p className="dntc_label">웹오피스작성</p>
                                        <p className="dntc_title">실험연구노트</p>
                                        <ul className="dntc_list">
                                            <li>연구과제명:개인용 연구과제</li>
                                            <li>노트명:실험연구노트</li>
                                            <li>작성자:김연구</li>
                                            <li>작성일자:2025-07-15 10:15:41</li>
                                        </ul>
                                    </a>
                                </li>
                                <li>
                                    <a href={""}>
                                        <p className="dntc_label">파일업로드</p>
                                        <p className="dntc_title">실험연구노트</p>
                                        <ul className="dntc_list">
                                            <li>연구과제명:개인용 연구과제</li>
                                            <li>노트명:실험연구노트</li>
                                            <li>작성자:김연구</li>
                                            <li>작성일자:2025-07-15 10:15:41</li>
                                        </ul>
                                    </a>
                                </li>
                                <li>
                                    <a href={""}>
                                        <p className="dntc_label">웹오피스작성</p>
                                        <p className="dntc_title">실험연구노트</p>
                                        <ul className="dntc_list">
                                            <li>연구과제명:개인용 연구과제</li>
                                            <li>노트명:실험연구노트</li>
                                            <li>작성자:김연구</li>
                                            <li>작성일자:2025-07-15 10:15:41</li>
                                        </ul>
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            <div className="dash_main">

                <section className="main_content">
                    <div className="dasharea">
                        <div className="main_box">
                            <div className="main_box_header">
                                <h3 className="dbh_tit">최근 참여연구과제</h3>
                                <div><Link to="/project">{CommonButton.MORE}</Link></div>
                            </div>
                            <div className="main_box_body">
                                <table className="main_table">
                                    <colgroup>
                                        <col width={"25%"} />
                                        <col width={"*"} />
                                        <col width={"30%"} />
                                    </colgroup>
                                    <thead>
                                        <tr>
                                            <th className="text_left">세부번호</th>
                                            <th>연구과제명</th>
                                            <th>연구책임자</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {projectList && projectList.map((project, index) => {
                                            return (
                                                <tr key={`participate-pjt-${project.pjt_cd}`}>
                                                    <td className="text_left"><span>{project.pjt_id}</span></td>
                                                    <td className="text_left"><a href="#" onClick={() => projectDetail(project.pjt_cd)} className="ellipsis">{project.pjt_nm}</a></td>
                                                    <td>{project.pjt_owner_nm}</td>
                                                </tr>
                                            )
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                    <div className="dasharea">
                        <div className="main_box">
                            <div className="main_box_header">
                                <h3 className="dbh_tit">최근 작성중인 페이지</h3>
                                <div><Link to="/note">{CommonButton.MORE}</Link></div>
                            </div>
                            <div className="main_box_body">
                                <table className="main_table">
                                    <colgroup>
                                        <col width={"25%"} />
                                        <col width={"*"} />
                                        <col width={"30%"} />
                                    </colgroup>
                                    <thead>
                                        <tr>
                                            <th className="text_left">연구과제</th>
                                            <th>노트명</th>
                                            <th>페이지명</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {writingPageList && writingPageList.map((page, index) => {
                                            return (
                                                <tr key={`writing-pg-${page.page_cd}`}>
                                                    <td className="text_left"><span>{page.pjt_nm}</span></td>
                                                    <td className="text_left"><span>{page.note_nm}</span></td>
                                                    <td className="text_left"><a href="#" onClick={() => pageDetail(page.note_cd, page.page_cd)} className="ellipsis">{page.page_nm}</a></td>
                                                </tr>
                                            )
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    <div className="dasharea">
                        <div className="main_box">
                            <div className="main_box_header">
                                <h3 className="dbh_tit">최근 점검요청한 페이지</h3>
                                <div><Link to="/check">{CommonButton.MORE}</Link></div>
                            </div>
                            <div className="main_box_body">
                                <table className="main_table">
                                    <colgroup>
                                        <col width={"20%"} />
                                        <col width={"*"} />
                                        <col width={"15%"} />
                                        <col width={"25%"} />
                                    </colgroup>
                                    <thead>
                                        <tr>
                                            <th className="text_left">연구과제</th>
                                            <th>노트명</th>
                                            <th>페이지명</th>
                                            <th>점검상태</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {approvalPageList && approvalPageList.map((page, index) => {
                                            return (
                                                <tr key={`review-request-pg-${page.page_cd || page.page_id || index}`}>
                                                    <td className="text_left"><span>{page.pjt_nm}</span></td>
                                                    <td className="text_left"><span>{page.note_nm}</span></td>
                                                    <td className="text_left"><a href="#" className="ellipsis">{page.page_nm}</a></td>
                                                    <td><span>{page.page_status}</span></td>
                                                </tr>
                                            )
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                    <div className="dasharea">
                        <div className="main_box">
                            <div className="main_box_header">
                                <h3 className="dbh_tit">최근 공람신청한 페이지</h3>
                                <div><Link to="/share">{CommonButton.MORE}</Link></div>
                            </div>
                            <div className="main_box_body">
                                <table className="main_table">
                                    <colgroup>
                                        <col width={"20%"} />
                                        <col width={"*"} />
                                        <col width={"15%"} />
                                        <col width={"25%"} />
                                    </colgroup>
                                    <thead>
                                        <tr>
                                            <th className="text_left">연구과제</th>
                                            <th>노트명</th>
                                            <th>페이지명</th>
                                            <th>공람상태</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {sharedPageList && sharedPageList.map((page, index) => {
                                            return (
                                                <tr key={`share-request-pg-${page.page_cd || page.page_id || index}`}>
                                                    <td className="text_left"><span>{page.pjt_nm}</span></td>
                                                    <td className="text_left"><span>{page.note_nm}</span></td>
                                                    <td className="text_left"><a href="#" className="ellipsis">{page.page_nm}</a></td>
                                                    <td><span>{page.page_status}</span></td>
                                                </tr>
                                            )
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    )
}

export default Dashboard;