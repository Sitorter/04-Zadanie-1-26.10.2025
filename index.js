function sprawdzTypDanych(w, typ) {
    if (w === null) return typ === 'null';
    return typeof w === typ;
}

function walidujTekst(w) {
    return w && typeof w === 'string' ? 'OK' : 'Błąd: tekst';
}

function walidujLiczbe(w) {
    if (w === '' || w == null) return 'Błąd: brak liczby';
    if (typeof w === 'string' && !isNaN(w)) w = Number(w);
    return typeof w === 'number' && !isNaN(w) ? 'OK' : 'Błąd: liczba';
}

function walidujBoolean(w) {
    if (typeof w === 'boolean') return 'OK';
    if (w === 'true' || w === 'false') return 'OK (po konwersji)';
    return 'Błąd: boolean';
}

function walidujFormularz(d) {
    console.log('Imię:', walidujTekst(d.imie));
    console.log('Nazwisko:', walidujTekst(d.nazwisko));
    console.log('Wiek:', walidujLiczbe(d.wiek));
    console.log('Zgoda:', walidujBoolean(d.zgoda));
}

walidujFormularz({imie:'Jan', nazwisko:'Kowalski', wiek:'25', zgoda:'true'});
