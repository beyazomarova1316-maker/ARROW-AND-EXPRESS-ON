const endirimHesabla = (mebleg) => {

    if (mebleg >= 200) {
        return mebleg - (mebleg * 0.20);
    } 
    
    else if (mebleg >= 100) {
        return mebleg - (mebleg * 0.10);
    } 
    
    else {
        return mebleg;
    }
};

console.log(endirimHesabla(250));
