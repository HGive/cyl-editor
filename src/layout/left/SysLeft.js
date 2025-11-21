import "../css/opms.css"
import React, {useState, useEffect} from "react";
import {commonApiGET} from "../../api/commonApi";
import { Link } from "react-router-dom";
import {faCircle, faTasks} from "@fortawesome/free-solid-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";

const SysLeft = () => {
    const [menuList, setMenuList] = useState([]);

    const getMenuList = async () => {
        try {
            const params = {menu_id : 'SYS'};
            const menuList = await commonApiGET('/opms/menu/list', params);
            setMenuList(menuList.list)
        } catch (error) {
            console.error("!!!!! ERROR USER LIST !!!!! ", error);
        }
    };

    const handleNodeSelect = (node) => {
        console.log(node)
    };

    useEffect( () => {
        getMenuList();
    }, []);

    return (
        <div className="opms-left">
            <div className="opms-menu-group">
                {menuList && menuList
                    .filter((a) => a.menu_ty === 'GROUP')
                    .map((b) => (
                        <div key={b.menu_id} className="">
                            {b.level === 1 ? (
                                // 대메뉴는 전체 보기로 이동
                                <div className="leftmenu_title">
                                    <Link to="/sys" className="opms-menu-link">
                                        {b.menu_title}
                                    </Link>
                                </div>
                            ) : (
                                <div className="lnb">
                                    <div key={b.menu_id} className="lnb_2depth">{b.menu_title}</div>
                                    <ul className="opms-menu-page">
                                        {menuList
                                            .filter((c)=> c.menu_ty === 'PAGE' && c.upper_cd === b.menu_cd)
                                            .map((d) => (
                                                <li key={d.menu_id}><Link to={d.menu_url}>{d.menu_title}</Link></li>
                                            ))}
                                    </ul>
                                </div>
                            )
                            }
                        </div>
                    ))
                }
            </div>
        </div>
    );
};

export default SysLeft;