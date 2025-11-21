import React, { useState, useEffect } from "react";
import AuthContext from "../AuthContext";
import {commonApiGET} from "../../api/commonApi";

const AuthProvider = ({ children }) => {
    const authToken = localStorage.getItem("auth_token");//로컬 저장소에 JWT 토큰 확인
    const [isLogin, setLogin] = useState((authToken === undefined || authToken === null ) ? false : true);
    const [user, setUser] = useState(null);

    // 로그아웃 함수
    const doLogout = () => {
        localStorage.removeItem("auth_token"); // 토큰 삭제
        setLogin(false);
    };

    const getUserInfo = async () => {
        try {
            const userInfo = await commonApiGET("/user/info");
            setUser(userInfo);
        } catch (error) {
            console.error("Failed to fetch user info", error);
        }
    };

    useEffect( () => {
        if (isLogin) {
            getUserInfo();
        }
    }, [isLogin]);

    return (
        <AuthContext.Provider value={{ isLogin, setLogin, doLogout, user, setUser }}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;

