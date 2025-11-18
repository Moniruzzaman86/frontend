export function textChange() {
    const googleTextChange = document.querySelector(".skiptranslate");

    if (googleTextChange) {
        let googleTextInnerText = googleTextChange.innerHTML;
        console.log("googleTextInnerText", googleTextInnerText);

        let replaceText = googleTextInnerText.replace("দ্বারা পরিচালিত", "");
        googleTextChange.innerHTML = replaceText;
    } else {
        console.error("Element not found: .skiptranslate .goog-te-gadget");
    }
}
