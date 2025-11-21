import { useEffect, useRef } from "react";
import { Editor } from "@tiptap/react";
import { TextSelection } from "@tiptap/pm/state";

const useNoteStreamProcessor = (editor, chunkData) => {
  const lastTargetRef = useRef(null);

  // chunkData가 새로 들어올 때마다 바로 처리
  useEffect(() => {
    if (!editor || !chunkData?.chunk) return;

    const { chunk, target_cell } = chunkData;

    // 커서 이동
    if (target_cell && lastTargetRef.current !== target_cell) {
      applyMarkdownFormatting(editor, false);
      lastTargetRef.current = target_cell;
      moveToTargetCell(editor, target_cell);  
    }

    // 텍스트 삽입
    processChunk(editor, chunk);

  }, [chunkData]);


  // 텍스트 청크 처리
  const processChunk = (editor, chunk) => {

    // 줄바꿈없으면 청크추가만
    if (!chunk.includes('\n')) {
      editor.chain().focus().insertContent(chunk).run();
      return
    }

    // 줄바꿈을 정확히 처리하기 위해 각 문자를 개별적으로 처리
    const splittedChunks = chunk.split(/(\n)/);

    for (let i = 0; i < splittedChunks.length; i++) {
      const splittedChunk = splittedChunks[i];
      if (splittedChunk === '\n') {
        applyMarkdownFormatting(editor);
        continue;
      }
      if (splittedChunk) editor.chain().focus().insertContent(splittedChunk).run();
    }
  };

  // 마크다운 포맷팅 적용
  const applyMarkdownFormatting = (editor, enter = true) => {
    let text = editor.state.selection.$head.parent.textContent.trim() || "";

    // 헤딩 처리
    const headingMatch = text.match(/^(#{1,3})(.*)/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const { processedText, hasBold } = processBoldText(headingMatch[2].trim());
      editor.commands.deleteRange({
        from: editor.state.selection.$head.start(),
        to: editor.state.selection.$head.end(),
      });
      editor.chain().focus().setNode("heading", { level }).run();
      if (hasBold) applyBoldFormatting(editor, headingMatch[2].trim());
      else editor.chain().focus().insertContent(processedText).run();
      insertNewParagraphBelow(editor);
      return;
    }

    // 불릿 리스트 처리 - 정확히 단일 *, +, - 인 경우만 처리
    const bulletMatch = text.match(/^([+\-*])\s+(.*)/);
    if (bulletMatch && bulletMatch[1].length === 1) { // 단일 문자인지 확인
      const { processedText, hasBold } = processBoldText(bulletMatch[2].trim());
      editor.commands.deleteRange({
        from: editor.state.selection.$head.start(),
        to: editor.state.selection.$head.end(),
      });
      if (!editor.isActive("bulletList")) editor.chain().focus().toggleBulletList().run();
      if (hasBold) applyBoldFormatting(editor, bulletMatch[2].trim());
      else editor.chain().focus().insertContent(processedText).run();
      insertNewParagraphBelow(editor);
      return;
    }

    // 순서 리스트 처리
    const orderedMatch = text.match(/^(\d+)\.\s+(.*)/);
    if (orderedMatch) {
      const { processedText, hasBold } = processBoldText(orderedMatch[2].trim());
      editor.commands.deleteRange({
        from: editor.state.selection.$head.start(),
        to: editor.state.selection.$head.end(),
      });
      if (!editor.isActive("orderedList")) editor.chain().focus().toggleOrderedList().run();
      if (hasBold) applyBoldFormatting(editor, orderedMatch[2].trim());
      else editor.chain().focus().insertContent(processedText).run();
      insertNewParagraphBelow(editor);
      return;
    }

    // 볼드 처리
    const { processedText, hasBold } = processBoldText(text);
    if (hasBold) {
      editor.commands.deleteRange({
        from: editor.state.selection.$head.start(),
        to: editor.state.selection.$head.end(),
      });
      applyBoldFormatting(editor, text);
      insertNewParagraphBelow(editor);
      return;
    }

    // 단순 줄바꿈
    if (enter) insertNewParagraphBelow(editor);;
  };

  // 타겟 셀로 커서 이동
  const moveToTargetCell = (editor, key) => {

    const pos = findCellPosition(editor, key);
    if (pos !== -1) {
      try {
        const cellNode = editor.state.doc.nodeAt(pos);
        const offset = cellNode?.content?.firstChild ? 2 : 1;
        editor.commands.setTextSelection(pos + offset);
        editor.commands.focus();
      } catch (err) {
        console.error("커서 이동 오류:", err);
      }
    }
  };

  // 특정 셀 위치 찾기
  const findCellPosition = (editor, key) => {
    let foundPos = -1;
    editor.state.doc.descendants((node, pos) => {
      if (node.type.name === "tableCell" && node.attrs["data-cell-key"] === key) {
        foundPos = pos;
        return false;
      }
      return true;
    });
    return foundPos;
  };

  // 볼드 텍스트 처리
  const processBoldText = (text) => {
    // 정확히 ** 쌍으로 감싸진 부분만 볼드 처리
    const boldPattern = /\*\*(.*?)\*\*/g;
    const hasBold = boldPattern.test(text);
    return {
      processedText: text.replace(boldPattern, "$1"),
      hasBold,
    };
  };

  // 볼드 포맷팅 적용
  const applyBoldFormatting = (editor, text) => {
    const boldRegex = /\*\*(.*?)\*\*/g;
    let match;
    let lastIndex = 0;

    while ((match = boldRegex.exec(text)) !== null) {
      const normalText = text.substring(lastIndex, match.index);
      if (normalText) editor.chain().focus().insertContent(normalText).run();

      const boldText = match[1];
      editor.chain().focus().toggleBold().insertContent(boldText).toggleBold().run();
      lastIndex = match.index + match[0].length;
    }

    const remainingText = text.substring(lastIndex);
    if (remainingText) editor.chain().focus().insertContent(remainingText).run();
  };
};

const insertNewParagraphBelow = (editor) => {
  editor.commands.enter();
  editor.commands.setNode('paragraph');
};

export default useNoteStreamProcessor;