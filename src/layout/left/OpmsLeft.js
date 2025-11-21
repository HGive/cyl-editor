import "../css/opms.css"
import React, {useState, useEffect} from "react";
import {commonApiGET} from "../../api/commonApi";
import { Link } from "react-router-dom";
import {faCircle, faTasks} from "@fortawesome/free-solid-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";

const OpmsLeft = () => {
    const [menuList, setMenuList] = useState([]);

    const getMenuList = async () => {
        try {
            const params = {menu_id : 'OPMS'};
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
            <ul className="opms-menu-group">
                {menuList && menuList
                    .filter(a => a.menu_ty === 'GROUP')
                    .map(b => (
                        b.upper_cd === '0000000000' ? (
                            <li key={b.menu_id} className="leftmenu_title">
                                <Link to="/support" className="opms-menu-link" state={{ upper_cd: b.upper_cd }}>
                                    {b.menu_title}
                                </Link>
                            </li>
                        ) : (
                            <li key={b.menu_id} className="lnb">
                                <div className="lnb_2depth">{b.menu_title}</div>
                                <ul className="opms-menu-page">
                                    {menuList
                                        .filter(c => c.menu_ty === 'PAGE' && c.upper_cd === b.menu_cd)
                                        .map(d => (
                                            <li key={d.menu_id}>
                                                <Link to={d.menu_url}>{d.menu_title}</Link>
                                            </li>
                                        ))}
                                </ul>
                            </li>
                        )
                    ))}
            </ul>
        </div>
    );
};

export default OpmsLeft;