import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import {useLocation, useNavigate} from "react-router";
import Table from "../../component/Table";
import {commonApiPOST} from "../../api/commonApi";

const Support = () => {

    const [searchParams] = useSearchParams();
    const location = useLocation();
    const board_cd = searchParams.get("board_cd") || location.state?.board_cd;
    const board_nm = searchParams.get("board_nm") || location.state?.board_nm;
    const upper_cd = searchParams.get("upper_cd") || location.state?.upper_cd;

    const [searchOption, setSearchOption] = useState({});
    const [tableRefresh, setTableRefresh] = useState(false);
    const navigate = useNavigate();


    const supportDetail = (SupportData) => {

        // 조회수 업데이트
        const updateHitCnt = async () => {
            try {
                await commonApiPOST('/support/boardWrite/updateHitCnt', { wr_seq: SupportData.wr_seq, wr_hit:SupportData.wr_hit });
            } catch (error) {
                console.error("조회수 업데이트 실패", error);
            } finally {
                const updatedData = {
                    ...SupportData,
                    wr_hit: SupportData.wr_hit + 1
                };
                navigate("/support/detail", { state: updatedData });
            }
        };
        updateHitCnt();
    }

    //등록화면 이동
    const supportCreate = () => {
        navigate("/support/create",{ state: { board_cd, board_nm: board_nm } });
    }


    useEffect(() => {
        setSearchOption({ board_cd: board_cd });
        setTableRefresh(prev => !prev);
    }, [board_cd]);



    const tableOption = {
        name: board_nm ? board_nm : "지원",
        id: "support",
        enableCheckBox: true,
        enableHeaderSort: true,
        enablePaging: true,
        pagingOption: {
            sizeSelect: { useAll: false, begin: 10, end: 50, size: 10 },
            pagingSize: 5
        },
        headers: [
            { col: "no", title: "No.", width: "10%", sort: false, align: "center" },
            { col: "wr_subject", title: "제목", width: "50%", sort: true },
            { col: "modify_emp_nm", title: "작성자", width: "20%", sort: true,align: "center" },
            { col: "wr_hit", title: "조회수", width: "10%", sort: true, align: "center" },
            { col: "dis_modify_dt", title: "작성일", width: "10%", sort: true,align: "center" }
        ],
        defaultSort:[{col:"dis_modify_dt", direction:"desc"}],
        apiUrl: "/support/boardWrite/list",
        colEventFn: [             // TODO - 열 이벤트 설정 => 상세보기 기능
            {col:"wr_subject",fn:supportDetail}
        ],

    };

    return (
        <div className="content-body">
            <div className="btn_area">
                {upper_cd !== "-1" && upper_cd !== undefined &&(
                    <div className="btn_area_right">
                    <button className="btn_type1" onClick={supportCreate}>
                        등록
                    </button>
                    </div>
                )}
            </div>
            <Table option={tableOption} searchOption={searchOption} refreshTokken={tableRefresh} />
        </div>

    );
};

export default Support;
