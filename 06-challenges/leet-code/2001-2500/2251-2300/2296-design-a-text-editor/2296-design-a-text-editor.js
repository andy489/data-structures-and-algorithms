// https://leetcode.com/problems/design-a-text-editor/

var TextEditor = function () {
    this.left = [];
    this.right = []; // stored reversed: top is the last element
};

/**
 * @param {string} text
 * @return {void}
 */
TextEditor.prototype.addText = function (text) {
    for (const ch of text) {
        this.left.push(ch);
    }
};

/**
 * @param {number} k
 * @return {number}
 */
TextEditor.prototype.deleteText = function (k) {
    const deleted = Math.min(k, this.left.length);
    this.left.length -= deleted;
    return deleted;
};

/**
 * @param {number} k
 * @return {string}
 */
TextEditor.prototype.cursorLeft = function (k) {
    const moves = Math.min(k, this.left.length);
    for (let i = 0; i < moves; i++) {
        this.right.push(this.left.pop());
    }
    return this.left.slice(-10).join('');
};

/**
 * @param {number} k
 * @return {string}
 */
TextEditor.prototype.cursorRight = function (k) {
    const moves = Math.min(k, this.right.length);
    for (let i = 0; i < moves; i++) {
        this.left.push(this.right.pop());
    }
    return this.left.slice(-10).join('');
};

/**
 * Your TextEditor object will be instantiated and called as such:
 * var obj = new TextEditor()
 * obj.addText(text)
 * var param_2 = obj.deleteText(k)
 * var param_3 = obj.cursorLeft(k)
 * var param_4 = obj.cursorRight(k)
 */
