import {aiPopup} from "../../component/Popup";

const TestPopOpen = () => {

    const userSelectPopup = () => {
        const view = 'UserPopup';
        const settings = {width : 500, height : 630, center : 1, resizable : 0};
        //팝업창 전송 데이터 페이지별 설정
        const postData = {
            user: '홍길동',
            role: 'admin'
        };

        const winObj = aiPopup.open(view, settings,function(popData) {
            console.log(popData);
        },'selectUser',postData);
    }

    const testPopup = () => {
        const view = 'TestPopup';
        const settings = {width : 500, height : 600, center : 1, resizable : 0};
        //팝업창 전송 데이터 페이지별 설정
        const postData = {
            user: '홍길동2',
            role: 'admin2'
        };

        const winObj = aiPopup.open(view, settings,function(popData) {
            console.log(popData);
        }, 'test', postData);
    }

    return (
        <div>
            <button  type="button" className="btn-popup" onClick={userSelectPopup}>사용자선택팝업</button>
            <button  type="button" className="btn-popup" onClick={testPopup}>테스트팝업</button>
        </div>
    );
};

export default TestPopOpen;