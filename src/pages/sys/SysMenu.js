import React, { useState } from 'react';
import Table from "../../component/Table";
import Modal from "../../component/Modal";
import {useForm} from "react-hook-form";
import {commonApiPOST} from "../../api/commonApi";

const SysMenu = () => {
    const [searchIndex, setSearchIndex] = useState({menu_id: 'ROOT'});
    const [tableRefresh, setTableRefresh] = useState(false);

    const [selectedMenu, setSelectedMenu] = useState(null); //선택된 node
    const [modalModifyToggle, setModalModifyToggle] = useState(false); //모달창 오픈 여부
    const formModify = useForm({mode: "onChange"});
    const [modalAddToggle, setModalAddToggle] = useState(false); //모달창 오픈 여부
    const formAdd = useForm({mode: "onChange"});

    //메뉴정보 모달
    const menuDetail = (menu) => {

    }

    const menuModifyModal = (menu) => {
        setSelectedMenu(menu);
        setModalModifyToggle(true);
    }

    const menuAddModal = (menu) => {
        setSelectedMenu(menu);
        setModalAddToggle(true);
    }

    const tableOption = {
        name:"메뉴목록",           //테이블 제목
        id:"sysmenu",                //테이블 ID
        enableCheckBox : false,      // 행 선택 checkbox 사용여부
        enableHeaderSort : false,    // 테이블 정렬 사용여부
        enablePaging : true,        // 테이블 페이징 사용여부
        pagingOption : {sizeSelect:{useAll:false,begin:10,end:50,size:10},pagingSize:5},          // 페이징 설정
        headers:[   // TODO - 헤더 묶음 기능(colspan, rowspan)
            {col:"no", title:"No.", width:"5%", sort:false, align:"center"},
            {col:"menu_cd",title:"코드", width:"10%", sort:true, align:"center"},
            {col:"menu_ty",title:"구분", width:"10%", sort:true, align:"center"},
            {col:"menu_id",title:"메뉴ID", width:"10%", sort:true, align:"center"},
            {col:"menu_title",title:"메뉴명", width:"20%", sort:true},
            {col:"menu_url",title:"메뉴URL", width:"20%", sort:true},
            {col:"edit",title:"수정", width:"5%", sort:false, default:{type:"button", value:"수정", condition:{c:'menu_ty', o:'eq', v:'PAGE'}, onClickFn:menuModifyModal} , align:"center"},
            {col:"add",title:"추가", width:"5%", sort:false, default:{type:"button", value:"추가", condition:{c:'menu_ty', o:'eq', v:'GROUP'}, onClickFn:menuAddModal} , align:"center"}
        ],
        colEventFn: [             // TODO - 열 이벤트 설정 => 상세보기 기능
            {col:"menu_id",fn:menuDetail}
        ],
        apiUrl:"/opms/menu/list",         // 목록조회 URL
        // TODO - 검색영역 설정
    }

    const menuSave = async (e) => {
        e.preventDefault();
        const isValid = await formAdd.trigger();
        if (isValid) {
            const menuData = formAdd.getValues();
            try {
                const response= await commonApiPOST('/sys/menu/save', menuData);
                formAdd.reset();
                setModalAddToggle(false);
                setTableRefresh(!tableRefresh);
            } catch (error) {
                console.error("!!!!! ERROR MENU SAVE !!!!! ", error);
            }
        }
    }

    const menuUpdate = async (e) => {
        e.preventDefault();
        const isValid = await formModify.trigger();
        if (isValid) {
            const menuData = formModify.getValues();
            try {
                const response= await commonApiPOST('/sys/menu/modify', menuData);
                formModify.reset();
                setModalModifyToggle(false);
                setTableRefresh(!tableRefresh);
            } catch (error) {
                console.error("!!!!! ERROR MENU MODIFY !!!!! ", error);
            }
        }
    }

    return (
        <div className="content-body">
            <Table option={tableOption} searchOption={searchIndex} refreshTokken={tableRefresh} />

            <Modal
                isOpen={modalAddToggle}
                onClose={() => {setModalAddToggle(false);formAdd.reset();}}
                header={<div>메뉴 추가</div>}
                body={
                    <form className="formAdd create-form">
                        <div className="enter-index">
                            <div className="enter-index-row-half">
                                <span className="enter-index-col">상위메뉴코드</span>
                                <input type="text" name="upper_cd" value={selectedMenu && selectedMenu.menu_cd} className="enter-index-input" readOnly={true} {...formAdd.register("upper_cd")}/>
                            </div>
                            <div className="enter-index-row-half">
                                <span className="enter-index-col">상위메뉴명</span>
                                <input type="text" name="upper_menu_title" value={selectedMenu && selectedMenu.menu_title} className="enter-index-input" readOnly={true} {...formAdd.register("upper_menu_title")}/>
                            </div>

                            <div className="enter-index-row-half">
                                <span className="enter-index-col">메뉴유형</span>
                                <select name="menu_ty" {...formAdd.register("menu_ty")}>
                                    <option value="GROUP">GROUP</option>
                                    <option value="PAGE">PAGE</option>
                                </select>
                            </div>
                            <div className="enter-index-row-half">
                                <span className="enter-index-col">메뉴코드</span>
                                <input type="text" name="menu_cd" className="enter-index-input" {...formAdd.register("menu_cd")}/>
                            </div>

                            <div className="enter-index-row-half">
                                <span className="enter-index-col">메뉴ID</span>
                                <input type="text" name="menu_id" className="enter-index-input" {...formAdd.register("menu_id")}/>
                            </div>
                            <div className="enter-index-row-half">
                                <span className="enter-index-col">메뉴명</span>
                                <input type="text" name="menu_title" className="enter-index-input" {...formAdd.register("menu_title")}/>
                            </div>

                            <div className="enter-index-row-half">
                                <span className="enter-index-col">메뉴URL</span>
                                <input type="text" name="menu_url" className="enter-index-input" {...formAdd.register("menu_url")}/>
                            </div>
                            <div className="enter-index-row-half">
                                <span className="enter-index-col">정렬순서</span>
                                <input type="text" name="menu_order" className="enter-index-input" {...formAdd.register("menu_order")}/>
                            </div>
                        </div>
                    </form>
                }
                footer={
                    <div className="btn-area">
                        <button className="btn btn-default btn-cancle" onClick={() => {setModalAddToggle(false); formAdd.reset();}}>취소</button>
                        <button className="btn btn-default btn-save" onClick={(e) => menuSave(e)}>저장</button>
                    </div>
                }
                option={{size:'large'}}
            />

            <Modal
                isOpen={modalModifyToggle}
                onClose={() => {setModalModifyToggle(false);formModify.reset();}}
                header={<div>메뉴 수정</div>}
                body={
                    <form className="formAdd create-form">
                        <div className="enter-index">
                            <div className="enter-index-row-half">
                                <span className="enter-index-col">상위메뉴코드</span>
                                <input type="text" name="upper_cd" value={selectedMenu && selectedMenu.upper_cd} className="enter-index-input" readOnly={true} {...formModify.register("upper_cd")}/>
                            </div>
                            <div className="enter-index-row-half">
                                <span className="enter-index-col">상위메뉴명</span>
                                <input type="text" name="upper_menu_title" value={selectedMenu && selectedMenu.menu_title} className="enter-index-input" readOnly={true} {...formModify.register("upper_menu_title")}/>
                            </div>

                            <div className="enter-index-row-half">
                                <span className="enter-index-col">메뉴유형</span>
                                <select name="menu_ty" defaultValue={selectedMenu && selectedMenu.menu_ty} {...formAdd.register("menu_ty")}>
                                    <option value="GROUP">GROUP</option>
                                    <option value="PAGE">PAGE</option>
                                </select>
                            </div>
                            <div className="enter-index-row-half">
                                <span className="enter-index-col">메뉴코드</span>
                                <input type="hidden" name="pre_menu_cd" value={selectedMenu && selectedMenu.menu_cd} {...formModify.register("pre_menu_cd")}/>
                                <input type="text" name="menu_cd" defaultValue={selectedMenu && selectedMenu.menu_cd} className="enter-index-input" {...formModify.register("menu_cd")}/>
                            </div>

                            <div className="enter-index-row-half">
                                <span className="enter-index-col">메뉴ID</span>
                                <input type="text" name="menu_id" defaultValue={selectedMenu && selectedMenu.menu_id} className="enter-index-input" {...formModify.register("menu_id")}/>
                            </div>
                            <div className="enter-index-row-half">
                                <span className="enter-index-col">메뉴명</span>
                                <input type="text" name="menu_title" defaultValue={selectedMenu && selectedMenu.menu_title} className="enter-index-input" {...formModify.register("menu_title")}/>
                            </div>

                            <div className="enter-index-row-half">
                                <span className="enter-index-col">메뉴URL</span>
                                <input type="text" name="menu_url" defaultValue={selectedMenu && selectedMenu.menu_url} className="enter-index-input" {...formModify.register("menu_url")}/>
                            </div>
                            <div className="enter-index-row-half">
                                <span className="enter-index-col">정렬순서</span>
                                <input type="text" name="menu_order" defaultValue={selectedMenu && selectedMenu.menu_order} className="enter-index-input" {...formModify.register("menu_order")}/>
                            </div>
                        </div>
                    </form>
                }
                footer={
                    <div className="btn-area">
                        <button className="btn btn-default btn-cancle" onClick={() => {setModalModifyToggle(false); formModify.reset();}}>취소</button>
                        <button className="btn btn-default btn-save" onClick={(e) => menuUpdate(e)}>저장</button>
                    </div>
                }
                option={{size:'large'}}
            />
        </div>
    )
};

export default SysMenu;