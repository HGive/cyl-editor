import {useRef, useEffect, useState, useContext} from "react";
import {jwtDecode} from "jwt-decode";
import {useNavigate} from "react-router";

import '../../layout/css/login.css';
import logo from '../../layout/img/logo.svg';

import AuthContext from "../../context/AuthContext";
import {commonApiLogin, commonApiPOST} from "../../api/commonApi";

const Login = () => {
    const [inputId, setInputId] = useState("");
    const [inputPwd, setInputPwd] = useState("");
    const [rememberId, setRememberId] = useState(false);

    const {isLogin, setLogin} = useContext(AuthContext);

    const inputIdRef = useRef(null);

    const navigate = useNavigate();
    useEffect(() => {
        if (isLogin) {
            navigate("/dashboard");
        } else {
            const savedId = localStorage.getItem("rememberedUserId");
            if (savedId) {
                setInputId(savedId);
                setRememberId(true);
            }
        }
    }, []);

    const doLogin = async () => {
        if (inputId.trim() === "") {
            alert("아이디을 입력하세요.");
            return;
        }
        if (inputPwd.trim() === "") {
            alert("비밀번호를 입력하세요.");
            return;
        }

        if (rememberId) {
            localStorage.setItem('rememberedUserId', inputId);
        } else {
            localStorage.removeItem('rememberedUserId');
        }

        try {
            const response = await commonApiLogin("/login", {
                username : inputId,
                password : inputPwd,
            }, {
                headers: {
                    "Content-Type": "application/json",
                }
            });

            let authToken = response.headers["authorization"];
            if (!authToken) {
                console.error("Authorization 헤더 없음");
                return;
            }

            // "Bearer " 접두사 제거
            authToken = authToken.split(" ")[1];

            // 토큰을 localStorage에 저장
            localStorage.setItem("auth_token", authToken);
            setLogin(true);//로그인 상태 변경
            
            // JWT 디코딩 (Payload에서 사용자 이름 가져오기)
            const payload = jwtDecode(authToken);
            const userName = payload.username;

            // 로그인 이력
            try {
                await commonApiPOST("/opms/loginHist/save", {
                    username : userName,
                });
            } catch (e) {
                console.error("로그인 이력 저장 실패", e);
            }

            alert(`${userName}님 로그인 하였습니다.`);
            navigate("/dashboard");
        } catch (error) {
            if (error.response) {
                const { status, data } = error.response;
                console.log(data);
                if (status === 401) {
                    alert(data.message);
                }
            }
        }

    };

    return (
        <div className="form">
            <div className="login-logo">
                <img src={logo}/>
            </div>

            <div className="login-form">
                <div>

                    <input
                        ref={inputIdRef}
                        type="text"
                        placeholder="아이디를 입력하세요."
                        name="username"
                        value={inputId}
                        onChange={(e) => setInputId(e.target.value)}
                        required
                        //defaultValue={rememberUserId}
                    />
                </div>
                <div>

                    <input
                        type="password"
                        placeholder="비밀번호를 입력하세요."
                        name="password"
                        value={inputPwd}
                        onChange={(e) => setInputPwd(e.target.value)}
                        onKeyDown={(e) => { if (e.key === "Enter") doLogin() }}
                        required
                    />
                </div>
                <div className="form-check">
                    <label className="toggle-btn">
                        <input
                            type="checkbox"
                            checked={rememberId}
                            onChange={(e)=>setRememberId(e.target.checked)}
                        />
                        <span className="slider"></span>
                    </label>
                    <label htmlFor='remember-id' className='check-label'>아이디 저장</label>
                </div>

                <button className="btn btn--form btn-login" value="Login" onClick={doLogin}>
                    LOGIN
                </button>
            </div>
        </div>
    )
}

export default Login;