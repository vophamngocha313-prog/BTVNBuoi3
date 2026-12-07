/* Exercise 9.2 – DOM family relations */
/* Bước 2-5: gõ thử trong Console của trình duyệt:
   document.getElementById("first")
   document.getElementById("first").firstChild
   document.getElementById("first").firstChild.nextSibling
   document.getElementById("first").parentNode                                   */

// Bước 6-7: duyệt các node con của #stories, tô nền các node không phải text
var stories = document.getElementById("stories");
for (i = 0; i < stories.childNodes.length; i++) {
    console.log("child " + i + " =" + stories.childNodes[i] +
                " nodeType=" + stories.childNodes[i].nodeType);
    if (stories.childNodes[i].nodeType == 1) {        // 1 = element, 3 = text
        stories.childNodes[i].style.backgroundColor = "#FFE393";
    }
}
