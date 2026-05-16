const highlightKeyword = (content, keyword) => {
    if (typeof content !== "string" || typeof keyword !== "string") {
        return "Invalid";
    }
    const k = content.split(" ");
    const result = []
    let check = false
    for (let key of k) {
        if (key.toLowerCase() === keyword.toLowerCase()) {
            result.push(`<strong>${key}</strong>`)
            check = true
        } else {
            result.push(key)
        }
    }
    return check ? result.join(" ") : content
}
console.log(highlightKeyword("Học JavaScript không khó, Học javascript khó đã có CodeFarm lo,CodeFarm - Học là có việc!", "JavaScript"))