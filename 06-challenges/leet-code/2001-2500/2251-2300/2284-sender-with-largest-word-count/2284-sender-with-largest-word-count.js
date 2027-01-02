// https://leetcode.com/problems/sender-with-largest-word-count/

/**
 * @param {string[]} messages
 * @param {string[]} senders
 * @return {string}
 */
var largestWordCount = function(messages, senders) {
    const wordsBySender = new Map();
    for (let i = 0; i < messages.length; i++) {
        const words = messages[i].split(' ').length;
        wordsBySender.set(senders[i], (wordsBySender.get(senders[i]) || 0) + words);
    }
    let best = "";
    let bestCount = 0;
    for (const [sender, count] of wordsBySender) {
        if (count > bestCount || (count === bestCount && sender > best)) {
            best = sender;
            bestCount = count;
        }
    }
    return best;
};
