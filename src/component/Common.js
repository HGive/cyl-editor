export const aiCommon = {
    isEmpty : function(value) {
        if (value == null) return true; // null or undefined
        if (typeof value === 'string') return value.trim() === '';
        if (Array.isArray(value)) return value.length === 0;
        if (typeof value === 'object') return Object.keys(value).length === 0;
        return false;
    },

    returnOrigin : function(text) {
        if(text != undefined &&  typeof text === "string" ) {
            text = text.replace(/&lt;/g, "<");
            text = text.replace(/&gt;/g,">");
        }
        return text;
    }
}