import axios from "axios";

const api = axios.create();

// 요청 인터셉터 (토큰 자동 추가)
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("auth_token");
        if (token) {
            config.headers["Authorization"] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// 응답 인터셉터 (401 에러 처리)
api.interceptors.response.use(
    (response) => response, // 정상 응답 그대로 반환
    (error) => {
        console.error("🔥 Global API Error:", error);

        if (!error.response) {
            alert("서버에 연결할 수 없습니다. 네트워크 상태를 확인해주세요.");
            return Promise.reject({ message: "Network Error" });
        }

        const { status, data } = error.response;
        console.log(error.response);
        if (status === 401) {
            if (data.status === 403 && data.message.includes("EXPIRED")) {
                alert("인증이 만료되었습니다.");
                localStorage.removeItem("auth_token");
                window.location.href = "/";
            } else {
                alert("접속인증이 되지 않았습니다.");
            }
            return Promise.reject({ message: "Unauthorized" });
        }

        if (status === 403) {
            alert("접근 권한이 없습니다.");
            return Promise.reject({ message: "Forbidden" });
        }

        if (status === 500) {
            alert("서버 오류가 발생했습니다. 잠시 후 다시 시도해주세요.");
            return Promise.reject({ message: "Internal Server Error" });
        }

        return Promise.reject(data);
    }
);

export default api;