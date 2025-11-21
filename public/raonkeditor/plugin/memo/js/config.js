G_KPlugin["memo"].config = {
    memoHolderUI: {
        html: '<div class="memoHolder">'
            + '<div class="memoHeader">'
            + '<span class="title"></span></div>'
            + '<div class="memoBody">'
            + '<span class="content"></span></div>'
            + '<div class="memoHolderBtns"><img class="modifyMemo" /><img class="deleteMemo" /></div>'
            + '</div>'
    },
    memoAreaUI: {
        //width: 240
    },
    useEditorPopup: true,
    event: {
        onBeforeCreateMemo: null,
        onBeforeModifyMemo: null
    },
    overrideLang: {
        
    },
    popupFileName: ''
};