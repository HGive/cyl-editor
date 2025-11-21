import { Link } from "react-router-dom";

const NotFound = () => {
    return (
        <div style={{ textAlign: "center", padding: "50px" }}>
            <h1>404 - Page Not Found</h1>
            <p>요청하신 페이지를 찾을 수 없습니다.</p>
            <Link to="/dashboard">대시보드로 이동</Link>
        </div>
    );
};

export default NotFound;