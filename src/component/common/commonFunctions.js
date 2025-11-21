export const handleDrop = (originalHandleDrop) => (view, event, slice, moved) => {
    // ✅ 기존 handleDrop 함수가 존재하면 먼저 실행
    if (originalHandleDrop && originalHandleDrop(view, event, slice, moved)) {
        return true; // 기존 동작이 처리되었으면 그대로 유지
    }

    // ✅ 새로운 기능 추가 (드래그된 파일이 이미지인지 확인)
    if (!moved && event.dataTransfer.files.length > 0) {
        const file = event.dataTransfer.files[0];

        // ✅ 파일 확장자 및 크기 제한 (10MB 이하)
        const isValidType = ["image/jpeg", "image/png"].includes(file.type);
        const isValidSize = file.size / 1024 / 1024 < 10;

        if (!isValidType || !isValidSize) {
            alert("이미지는 jpg 또는 png 형식이어야 하며, 10MB 이하여야 합니다.");
            return true; // 이벤트 처리 완료 (기본 동작 방해)
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            const { schema } = view.state;
            const coordinates = view.posAtCoords({ left: event.clientX, top: event.clientY });

            if (!coordinates) return;

            const node = schema.nodes.image.create({ src: e.target.result });
            const transaction = view.state.tr.insert(coordinates.pos, node);
            view.dispatch(transaction);
        };
        reader.readAsDataURL(file);

        return true; // 이벤트 처리 완료 (기본 동작 방해)
    }

    return false; // 기본 동작 유지
};
