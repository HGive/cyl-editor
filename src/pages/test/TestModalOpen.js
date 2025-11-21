import { useState } from "react";
import Modal from "../../component/Modal";

/*FORM 설정*/
import { useForm } from "react-hook-form";
import FormErrorMessage, {validationRules} from "../../component/ValidationRules";

const TestModalOpen = () => {
    const [modalToggle, setModalToggle] = useState(false); //모달창 오픈 여부
    const [noteData, setNoteData] = useState("");
    const formA = useForm({mode: "onChange"});

    const noteSave = async (e) => {
        e.preventDefault();
        const isValid = await formA.trigger(); // formA 필드 유효성 검사
        if (isValid) {
            const noteFormData = formA.getValues(); // formA 필드 데이터
            setNoteData(noteFormData);
            console.log("noteFormData",noteFormData);
            setModalToggle(false);
        }
    }

    return (
        <div className="test">
            {noteData.nt_nm}
            <button className="note_add" onClick={() => setModalToggle(true)}>노트등록</button>
            <Modal
                isOpen={modalToggle}
                onClose={() => setModalToggle(false)}
                header={<div>노트 등록</div>}
                body={
                    <form className="formA">
                        <input type="text" name="nt_nm" className="enter-index-input" {...formA.register("nt_nm")}/>
                        <input type="text" name="nt_desc" className="enter-index-input" {...formA.register("nt_desc")}/>
                    </form>
                }
                footer={
                    <div className="btn-area">
                        <button className="btn btn-default btn-cancle" onClick={() => setModalToggle(false)}>취소</button>
                        <button className="btn btn-default btn-add" onClick={noteSave}>등록</button>
                    </div>
                }
            />
        </div>
    );
};

export default TestModalOpen;