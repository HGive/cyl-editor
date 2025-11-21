import {useState} from "react";
import {Dialog} from "../../component/Dialog";

const TestDialog = () => {
    const [testText, setTestText] = useState({});
    const dialogTest = () => {
        var options = {icon: 'info',
            title: '알림',
            text: '이것은 단순한 알림입니다.',
        };

        Dialog.alert(options,function() {
            console.log("콜백테스트");
        });
    }

    const dialogTest2 = () => {
        setTestText("123");
        var options = {icon: 'info',
            title: '알림',
            text: '이것은 두번째 단순한 알림입니다.',
        };

        Dialog.alert(options,function() {
            console.log("Test",testText);
        });
    }

    const dialogTest3 = () => {
        var options = {icon: 'info',
            title: '알림',
            text: '이것은 세번째 단순한 알림입니다.',
        };

        Dialog.confirm(options,function() {
            console.log("콜백테스트");
        });
    }

    return (
        <div style={{ padding: '2rem' }}>
            <h2>SweetAlert2 예제</h2>
            <button onClick={dialogTest} style={{ marginRight: '1rem' }}>
                Alert 띄우기
            </button>
            <button onClick={dialogTest2} style={{ marginRight: '1rem' }}>
                Alert 띄우기
            </button>
            <button onClick={dialogTest3}>
                Confirm 띄우기
            </button>
        </div>
    );
};

export default TestDialog;