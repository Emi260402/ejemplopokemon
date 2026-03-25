const btnBuscar = document.getElementById('btnBuscar');
const inputNombrePokemon = document.getElementById('pokemonName');
const sectionInfoPokemon = document.getElementById('infoPokemon');

btnBuscar.addEventListener('click', () => {
    const nombre = inputNombrePokemon.value.toLowerCase().trim();
    if (nombre) {
        buscarPokemon(nombre);
    }
});

async function buscarPokemon(nombre) {
    sectionInfoPokemon.innerHTML = '<p>Buscando Pokemon ...</p>';
    
try {
        // 1. Buscamos los datos básicos del Pokemon
        const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`);
        if (!respuesta.ok) throw new Error('Pokemon no encontrado');
        const datos = await respuesta.json();

        // 2. Buscamos las debilidades (están en la URL del tipo)
        const urlTipo = datos.types[0].type.url;
        const respuestaTipo = await fetch(urlTipo);
        const datosTipo = await respuestaTipo.json();

        // Extraemos los nombres de los tipos que le hacen daño doble (debilidades)
        const debilidades = datosTipo.damage_relations.double_damage_from
            .map(d => d.name)
            .join(', ');

        mostrarInfoPokemon(datos, debilidades);

    } catch (error) {
        sectionInfoPokemon.innerHTML = `<p style="color: red;">${error.message}</p>`;
        document.body.className = ''; 
    }
}

function mostrarInfoPokemon(datos, debilidades) {
    const tipo = datos.types[0].type.name;

    if (['electric', 'fire', 'water'].includes(tipo)) {
        document.body.className = tipo; 
    } else {
        document.body.className = 'default'; 
    }

    sectionInfoPokemon.innerHTML = `
        <div>
            <img src="${datos.sprites.other['official-artwork'].front_default}" alt="${datos.name}">
            <h2>${datos.name}</h2>
            <p><strong>Tipo:</strong> ${tipo}</p>
            <p class="debilidad"><strong>Debilidades:</strong> ${debilidades}</p>
        </div>
    `;
}