function stipendiyaHesabla(bal) {

   
    function faizHesabla() {
        return (bal / 100) * 100;
    }

    let faiz = faizHesabla();

    if (faiz >= 80) {
        return "Stipendiya alacaqsınız";
    } else {
        return "Ala bilməyəcəksiniz";
    }
}

console.log(stipendiyaHesabla(85));
console.log(stipendiyaHesabla(70));