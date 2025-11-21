import "../css/opms.css";
import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { commonApiGET } from "../../api/commonApi";
import { Link } from "react-router-dom";

const SupportLeft = () => {
    const [boardGrpList, setBoardGrpList] = useState([]);
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const getBoardGrpList = async () => {
        try {
            const boardGrpList = await commonApiGET('/support/boardGrp/list');
            setBoardGrpList(boardGrpList);
            const processedList = boardGrpList.map(item => ({
                boardgrp_id: item.boardgrp_id,
                boardgrp_cd: item.boardgrp_cd,
                boardgrp_nm: item.boardgrp_nm,
                board_cd: item.board_cd,
                board_nm: item.board_nm,
                upper_cd: item.upper_cd,
                type: item.type,
                board_url: `/support/board/${item.boardgrp_cd}`
            }));

            setBoardGrpList(processedList);
        } catch (error) {
            console.error("게시판 그룹 목록 조회 실패", error);
        }
    };
    const handleClick = (boardGrpCd) => {
        const newSearchParams = new URLSearchParams(searchParams);
        newSearchParams.set("boardGrpCd", boardGrpCd);
        navigate(`/support?${newSearchParams.toString()}`);
    };

    useEffect(() => {
        getBoardGrpList();
    }, []);

    return (
        <div className="opms-left">
            <div className="opms-menu-group">
                {boardGrpList
                    .filter(item => item.type  === 'G')
                    .map((group) => (
                        <div key={group.boardgrp_cd} className="">
                            {group.upper_cd === '-1' ? (
                                    // 대메뉴는 전체 보기로 이동
                                <div className="leftmenu_title">
                                    <Link to="/support" className="opms-menu-link" state={{ upper_cd: group.upper_cd }}>
                                        {group.boardgrp_nm}
                                    </Link>
                                </div>
                            ):(
                                <>
                                <div className="lnb">
                                    <div className="lnb_2depth">{group.boardgrp_nm} {/* 그룹명 표시 */}</div>
                                    <ul className="opms-menu-page">
                                        {boardGrpList
                                            .filter((board) => board.type === 'B' && board.boardgrp_cd  === group.boardgrp_cd)
                                            .map((board) => (
                                                <li key={board.board_cd}>
                                                    <Link to="/support"
                                                        state={{ board_cd: board.board_cd, board_nm: board.board_nm, upper_cd: board.upper_cd }}>
                                                        {board.board_nm}
                                                    </Link>
                                                </li>
                                            ))}
                                    </ul>
                                </div>
                                </>
                                )}
                        </div>
                    ))}
            </div>
        </div>
    );
};

export default SupportLeft;
