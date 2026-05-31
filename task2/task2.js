const netMaasHesabla = function(maas) {
    let vergi = maas * 0.13;
    let netMaas = maas - vergi;

    return netMaas;
};

console.log(netMaasHesabla(1000));