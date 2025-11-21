import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  activeDocumentId: null,
  editorKey: 0,
  json: {
    type: "doc",
    content: [
      {
        type: "paragraph",
        content: [
          {
            type: "text",
            text: "",
          },
        ],
      },
    ],
  }, // JSON 형식 전달,
  externalJson: {
    type: "doc",
    content: [
      {
        type: "paragraph",
        content: [
          {
            type: "text",
            text: "",
          },
        ],
      },
    ],
  }, // JSON 형식 전달,
  html: "", // HTML 상태 추가
  text: "", // 텍스트 상태 추가
  changedByDoc: false, // "base" 또는 "doc"
};

const cylEditorSlice = createSlice({
  name: 'cylEditor',
  initialState,
  reducers: {
    setActiveDocument(state, action) {
      state.activeDocumentId = action.payload; // 현재 편집 중인 문서 ID 저장
      state.editorKey = action.payload || 0;
    },
    setEditorJson(state, action) {
      state.json = action.payload; // JSON 형태로 상태 업데이트
    },
    setExternalEditorJson(state, action) {
      if (JSON.stringify(state.externalJson) === JSON.stringify(action.payload)) return;
      state.externalJson = action.payload; // JSON 형태로 상태 업데이트
    },
    setEditorHTML(state, action) {
      state.html = action.payload; // HTML 상태 업데이트
    },
    setEditorText(state, action) {
      state.text = action.payload; // 텍스트 상태 업데이트
    },
    resetEditorState(state) {
      state.activeDocumentId = null; // 새 문서 모드
      state.editorKey = 0;
      state.json = {
        type: "doc", content: [{
          type: "paragraph",
          content: [
            {
              type: "text",
              text: "",
            },
          ],
        }]
      }; // 초기화
      state.externalJson = {
        type: "doc", content: [{
          type: "paragraph",
          content: [
            {
              type: "text",
              text: "",
            },
          ],
        }]
      }; // 외부 state
      state.html = "";
      state.changedByDoc = false;
    },
    resetExternalEditorState(state) {
      state.externalJson = {
        type: "doc", content: [{
          type: "paragraph",
          content: [
            {
              type: "text",
              text: "",
            },
          ],
        }]
      }; // 외부 state
      state.html = "";
      state.changedByDoc = false;
    },
    setChangedByDoc(state, action) {
      state.changedByDoc = action.payload;
    },
    setEditorReferences(state, action) {
      state.references = action.payload;
    },
  },
});

export const { setActiveDocument, setEditorJson, setExternalEditorState, setEditorHTML, setEditorText, resetEditorState, resetExternalEditorState ,setChangedByDoc, setEditorReferences } = cylEditorSlice.actions;
export default cylEditorSlice.reducer;