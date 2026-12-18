
// Lab 1: Menjelajahi DOM lewat Console

console.log("=== Lab 1: Menjelajahi DOM ===");

// Menampilkan judul halaman
console.log("Judul halaman:", document.title);

// Menampilkan teks dari elemen h1
console.log(
    "Teks h1:",
    document.querySelector("h1").textContent
);

// Menghitung jumlah elemen section
console.log(
    "Jumlah section:",
    document.querySelectorAll("section").length
);

// Menghitung jumlah anak langsung dari body
console.log(
    "Jumlah anak langsung body:",
    document.body.children.length
);

// Menampilkan tag anak pertama dari main
console.log(
    "Tag anak pertama main:",
    document.querySelector("main").firstElementChild.tagName
);

// Menampilkan tag induk dari elemen h1
console.log(
    "Tag induk h1:",
    document.getElementById("judul").parentElement.tagName
);
