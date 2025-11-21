import "../css/header.css";
import {useContext, useState, useEffect} from "react";
import AuthContext from "../../context/AuthContext";
import {useNavigate} from "react-router";
import { Link } from "react-router-dom";
import {Icon} from "../../component/Icon";

const Header = () => {
    const {doLogout, user} = useContext(AuthContext);
    const [menuList, setMenuList] = useState([]);
    const [selectedHeader, setSelectedHeader] = useState('');

    const navigate = useNavigate();
    const logout = () => {
        if (window.confirm("로그아웃 하시겠습니까?")) {
            doLogout();
            navigate("/login");
        }
    }

    const setHeaderMenu = (menu_id) =>{
        setSelectedHeader(menu_id);
    }

    useEffect( () => {
        if (user && user.user_auth) {
            if (user.user_auth.authMenuList) {
                setMenuList(user.user_auth.authMenuList);
            }
        }
    },[user]);

    //TODO - 헤더 매뉴 이동 시 현재 매뉴 표시

    return (
        <header className="header">
            <div className="top_gnb">
                <h1 className="logo"><Link to="/"><span>&nbsp;</span></Link></h1>
                <nav className="nav">
                    <ul className="nav-menu">
                        {menuList && menuList.map( (menu) => (
                            <li key={menu.menu_id}><Link to={menu.menu_url} className={selectedHeader === menu.menu_id ? 'on' : ''} onClick={()=>setHeaderMenu(menu.menu_id)}>{Icon[menu.menu_id]}<span>{menu.menu_title}</span></Link></li>
                        ))}
                    </ul>
                </nav>
            </div>
            <div className="top_link_wrap">
                <ul className="top_link">
                    <li><Link to="/mypage">Mypage</Link></li>
                    {user && user.role === 'ROLE_ADMIN' ? <li><Link to="/opms">운영관리</Link></li> : ''}
                    {user && user.role === 'ROLE_SYSMAN' ? <li><Link to="/sys">시스템관리</Link></li> : ''}
                    <li><Link to="/test/upload">테스트</Link></li>
                </ul>
                <div className="top_user">
                    <div className="top_user_name">{user ? `${user.user_nm}` : ''}</div>
                    <a className="top_user_logout" onClick={logout}>로그아웃</a>
                </div>
            </div>
        </header>
    );
};

export default Header;