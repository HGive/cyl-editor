import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    noteTypes: [
        // { className: "select", korName: "선택", engName: "select" },
        { className: "ExperimentPlanNote", korName: "실험 계획서", engName: "Experiment Plan" ,type : "base", templateId : 0},
        { className: "ExperimentLogA", korName: "실험 일지 A", engName: "Experiment Log A" ,type : "base", templateId : 0},
        { className: "ExperimentLogB", korName: "실험 일지 B", engName: "Experiment Log B" ,type : "base", templateId : 0},
        { className: "ExperimentLogC", korName: "실험 일지 C", engName: "Experiment Log C" ,type : "base", templateId : 0},
        { className: "ExperimentLogD", korName: "실험 일지 D", engName: "Experiment Log D" ,type : "base", templateId : 0},
        { className: "ExperimentLogE", korName: "실험 일지 E", engName: "Experiment Log E" ,type : "base", templateId : 0},
        { className: "ExperimentLogF", korName: "실험 일지 F", engName: "Experiment Log F" ,type : "base", templateId : 0},
        { className: "AnalysisNote", korName: "분석", engName: "Analysis" ,type : "base", templateId : 0},
        { className: "DraftReport", korName: "초안 보고서", engName: "Draft Report" ,type : "base", templateId : 0},
        { className: "PeerReviewNote", korName: "동료 검토", engName: "Peer Review" ,type : "base", templateId : 0},
    ],
    selectedNoteClassName: "select",
    selectedNoteKorName: "선택",
    selectedNoteEngName: "select",
    selectedOtherForm: "",
    noteContent: "",
    selectedType: "",
    selectedTemplateId : 0,
    selectedNoteType : {}
};

const formSlice = createSlice({
    name: "form",
    initialState,
    reducers: {
        setSelectedNoteFormByClass: (state, action) => {
            // className으로 객체 찾기
            const selectedForm = state.noteTypes.find(
                (note) => note.className === action.payload
            );

            if (selectedForm) {
                state.selectedNoteClassName = selectedForm.className;
                state.selectedNoteKorName = selectedForm.korName;
                state.selectedNoteEngName = selectedForm.engName;
                state.selectedTemplateId = selectedForm.templateId;
                state.selectedType = selectedForm.type;
                state.selectedNoteType = selectedForm; // ✅ 전체 객체 저장
            } else {
                state.selectedNoteClassName = "select";
                state.selectedNoteKorName = "선택";
                state.selectedNoteEngName = "select";
                state.selectedTemplateId = 0;
                state.selectedType = "";
                state.selectedNoteType = null;
            }
        },
        setSelectedNoteFormByEng: (state, action) => {
            // className으로 객체 찾기
            const selectedForm = state.noteTypes.find(
                (note) => note.engName === action.payload
            );

            if (selectedForm) {
                state.selectedNoteClassName = selectedForm.className;
                state.selectedNoteKorName = selectedForm.korName;
                state.selectedNoteEngName = selectedForm.engName;
                state.selectedTemplateId = selectedForm.templateId;
                state.selectedType = selectedForm.type;
                state.selectedNoteType = selectedForm; // ✅ 전체 객체 저장
            } else {
                state.selectedNoteClassName = "select";
                state.selectedNoteKorName = "선택";
                state.selectedNoteEngName = "select";
                state.selectedTemplateId = 0;
                state.selectedType = "";
                state.selectedNoteType = null;
            }
        },
        setNoteContent: (state, action) => {
            state.noteContent = action.payload;
        },
        setUserTemplates: (state, action) => {
            // 🔥 기존 noteTypes에 사용자 템플릿 추가
            const userTemplates = action.payload.map(template => ({
                className: template.title,  // 🔥 title을 className으로 저장
                korName: template.title,   // 🔥 title을 korName으로 저장
                engName: template.title,   // 🔥 title을 engName으로 저장
                type : "user",
                templateId : template.id
            }));

            state.noteTypes = [...state.noteTypes, ...userTemplates]; // 기존 템플릿 + 사용자 템플릿
        },
        setSelectedUserTemplate: (state, action) => {
            const { id, title } = action.payload;
            const selectedForm = {
                className: title,
                korName: title,
                engName: title,
                type: "user",
                templateId: id,
            };
            state.selectedNoteClassName = selectedForm.className;
            state.selectedNoteKorName = selectedForm.korName;
            state.selectedNoteEngName = selectedForm.engName;
            state.selectedTemplateId = selectedForm.templateId;
            state.selectedType = selectedForm.type;
            state.selectedNoteType = selectedForm; // ✅ 전체 객체 저장
        },
        clearUserTemplates: (state) => {
            // 🔥 초기 상태로 noteTypes 리셋
            state.noteTypes = initialState.noteTypes;
        },
    },
});

export const { setSelectedNoteFormByClass, setSelectedNoteFormByEng, setNoteContent , setUserTemplates, setSelectedUserTemplate, clearUserTemplates } = formSlice.actions;
export default formSlice.reducer;