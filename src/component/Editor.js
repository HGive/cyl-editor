import React, { useState } from 'react';
import { RaonkEditor } from 'raonkeditor-react';

const Editor = (props) => {
    const option = props.option;
    const handleBeforeLoad = () => {
        window.RAONKEDITOR.SetHtmlContents(option.content, option.id);
    };

    return (
        <div>
            <RaonkEditor
                id={option.id}
                mode={option.mode}
                config={{ Lang: 'ko-kr', Width: '100%', Height: option.height ? option.height : '1060px', DevelopLangage: 'NONE' }}
                onBeforeLoad={handleBeforeLoad}
            />
        </div>
    )
}

export default Editor;