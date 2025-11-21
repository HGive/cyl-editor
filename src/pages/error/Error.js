import { useParams } from "react-router-dom";

const Error = () => {
    const { code } = useParams();

    return (
        <div>
            <h1>오류가 발생하였습니다.</h1>
            {code}
        </div>
    );
};

export default Error;