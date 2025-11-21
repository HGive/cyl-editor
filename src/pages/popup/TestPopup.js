import {useEffect} from "react";
import {aiPopup} from "../../component/Popup";

const TestPopup = () => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get('ptoken');

    // 부모창으로 팝업창 데이터 전송
    const dataPost = () => {
        //테스트용 데이터
        var data = {test2:"test2"}
        aiPopup.setChildData(token,data);
        window.close()
    }

    useEffect(()=> {
        // 부모창의 전송데이터 가져오기
        var parentData = aiPopup.getOpenerData(token);
        console.log('부모창 데이터:', parentData);
    },[]);

    return (
        <div>
            testpopup
            <button  type="button" className="btn-popup" onClick={dataPost}>데이터전송</button>
        </div>
    );
};

export default TestPopup;