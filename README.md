# MIROYU — задласан сайт

## Ажиллуулах
ZIP-ийг бүрэн задлаад index.html-ийг нээнэ. Эсвэл VS Code Live Server ашиглана. GitHub Pages-д index.html, css, js, data, assets хавтсыг хамтад нь байршуулна.

## Бүтэц
- index.html — үндсэн HTML; хоёр iframe-ийн srcdoc хичээл болон inline event/style атрибут хэвээр.
- css/ — 37 загварын файл, эх дарааллаар.
- js/ — 28 JavaScript файл, эх дарааллаар.
- data/ — эх JSON өгөгдлийг DOM-д ижил ID-аар байршуулдаг 3 JS файл (file:// дээр fetch хэрэггүй).
- assets/embedded/ — HTML-д base64 хэлбэрээр байсан зургууд.
- assets/MISSING_ASSETS.txt — эх файлд дурдсан боловч хавсаргагдаагүй 123 файлын жагсаалт. Хуучин сайтын assets хавтсаас эдгээрийг ижил нэрээр assets/ дотор хуулна.

Эх кодын ажиллагааны логикийг өөрчлөөгүй. JavaScript синтаксийг Node.js-аар шалгасан; браузерын бүх үйлдэл болон онлайн дууг бүрэн туршаагүй.
