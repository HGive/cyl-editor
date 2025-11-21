export const validationRules = {
    /*이메일*/
    email: {
        required: "이메일을 입력해주세요",
        pattern: {
            value: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/,
            message: "이메일 형식이 올바르지 않습니다",
        },
    },
    /*패스워드*/
    password: {
        required: "비밀번호를 입력해주세요",
        minLength: {
            value: 6,
            message: "비밀번호는 최소 6자리 이상입니다",
        },
    },
    /*과제번호*/
    prjId: {
        required: "과제번호 (은)는 필수 입력 항목 입니다",
        pattern: {
            value: /^[A-Za-z0-9_-]+$/,
            message: "[영문숫자_-] 외 입력불가",
        },
    },
    
    /*페이지명*/
    page_nm: {
        required: "페이지명 (은)는 필수 입력 항목 입니다"
    },
    page_wr_mode: {
        required: "작성방법 (은)는 필수 입력 항목 입니다",
    },

    /*페이지점검*/
    pjt_owner: {
        required: "과제책임자 (은)는 필수 항목 입니다"
    },
    cover_seq: {
        required: "표지를 선택해주시기 바랍니다"
    },

    /*공람*/
    req_desc: {
        required: "공람신청사유 (은)는 필수 항목 입니다"
    },

    refuse_desc: {
        required: "반려사유 (은)는 필수 항목 입니다"
    },
    // ... 추가 필드들
};

export default function FormErrorMessage({ error }) {
    return error ? <p style={{ color: "red" }}>{error.message}</p> : null;
}