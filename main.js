let rubrica = {
    'contatti': [
      {'nome': 'Jessica', 'telefono': '3331111111'},
      {'nome': 'Francesco', 'telefono': '3332222222'},
      {'nome': 'Nicole', 'telefono': '3333333333'},
      {'nome': 'Ludovica', 'telefono': '3334444444'}
    ],

    // Mostra contatti:
        mostraContatti: function() {
        rubrica.contatti.forEach(  (contatto) => console.log(`${contatto.nome}: ${contatto.telefono}`)  ); 
    
},

    // Stampa contatto specifico:
        stampaContatto: function(nome){
        let contatto = rubrica.contatti.find( (contatto) => contatto.nome === nome );
        if (contatto) {
            console.log(`Contatto trovato: ${contatto.nome}: ${contatto.telefono}`);
        } else {
            console.log(`Contatto con nome ${nome} non trovato.`);
        }
},




    //  Rimuovi o aggiungi contatto:
    rimuoviContatto: function(nome, numero) {
        let contatto = rubrica.contatti.find( (contatto) => contatto.nome === nome );
        let index = rubrica.contatti.indexOf(contatto);
        if (contatto){
            rubrica.contatti.splice(index, 1);
            console.log(`Contatto ${nome} con numero ${numero} rimosso.`);
        } else {
            rubrica.contatti.push({'nome': nome, 'telefono': numero});
            console.log(`Contatto ${nome} con numero ${numero} aggiunto.`);

        }
    },

    // Modifica contatto:
    modificaContatto: function(nome, nuovoNumero){
        let contatto = rubrica.contatti.find( (contatto) => contatto.nome === nome)
        if (contatto){
            console.log(`Contatto ${nome} con numero ${contatto.telefono} modificato in ${nuovoNumero}.`);
            contatto.telefono = nuovoNumero;
        } else {
            console.log(`Contatto con nome ${nome} non trovato. Impossibile modificare.`);
        }
        
    }
    
    
}

rubrica.mostraContatti();
rubrica.stampaContatto('Jessica');
rubrica.stampaContatto('Giulia');
rubrica.rimuoviContatto('Francesco', '3332222222');
rubrica.rimuoviContatto('Giulia', '3335555555');
rubrica.modificaContatto('Nicole', '678645789');
rubrica.mostraContatti();

