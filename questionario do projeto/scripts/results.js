function convertLocalStorageToObject() {
    const localStorageData = {}; // Initialize an empty object to hold LocalStorage data.

    // Loop through all items in LocalStorage
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i); // Get the key at the current index.
        const value = localStorage.getItem(key); // Get the value associated with the key.

        // Parse the value if it's valid JSON
        try {
            localStorageData[key] = JSON.parse(value); // Attempt to parse the value as JSON.
        } catch (e) {
            localStorageData[key] = value; // If parsing fails, store the raw value.
        }
    }

    return localStorageData; // Return the object containing LocalStorage data.
}

function populateTable() {
    const participants = convertLocalStorageToObject();
    const tableBody = document.getElementById("results-table").getElementsByTagName("tbody")[0];

    for (const participantId in participants) {
        const participant = participants[participantId];
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${participantId}</td>
            <td>${participant.age || "-"}</td>
            <td>${participant.gender || "-"}</td>
            <td>${participant.galeryFrequency || "-"}</td>
            <td>${participant.galery1 || "-"}</td>
            <td>${participant.galery2 || "-"}</td>
            <td>${participant.galery3 || "-"}</td>
            <td>${participant.explorarText || "-"}</td>
            <td>${participant.pesquisaCategoriasText || "-"}</td>
            <td>${participant.pesquisaCorText || "-"}</td>
            <td>${participant.pesquisaImagensHistogramaText || "-"}</td>
            <td>${participant.comparacaoText || "-"}</td>
            <td>${participant.AVfrequencia || "-"}</td>
            <td>${participant.AVcomplexidade || "-"}</td>
            <td>${participant.AVfacilidade || "-"}</td>
            <td>${participant.AVajuda || "-"}</td>
            <td>${participant.AVintegracao || "-"}</td>
            <td>${participant.AVinconsistencias || "-"}</td>
            <td>${participant.AVaprender || "-"}</td>
            <td>${participant.AVutilizacao || "-"}</td>
            <td>${participant.AVconforto || "-"}</td>
            <td>${participant.AVlidar || "-"}</td>
            <td>${participant.eficienterange || "-"}</td>
            <td>${participant.facilrange || "-"}</td>
            <td>${participant.confusaorange || "-"}</td>
            <td>${participant.interesserange || "-"}</td>
        `;

        tableBody.appendChild(row);
    }
}

populateTable();

const experiencia_labels = ["Inefeciência", "Dificuldade", "Evidencia", "Interesse"];

function calcularMedias() {
    let arrayfinal = [];
    //eficiencia
    const participants = convertLocalStorageToObject();
    let soma = 0;
    for (let participantId in participants) {
        let participant = Number(participants[participantId].eficienterange)
        soma += participant;
    }
    let media = soma / localStorage.length
    arrayfinal.push(media)

    //facilidade
    soma = 0;
    for (let participantId in participants) {
        let participant = Number(participants[participantId].facilrange)
        soma += participant;
    }
    media = soma / localStorage.length
    arrayfinal.push(media)

    //confusão
    soma = 0;
    for (let participantId in participants) {
        let participant = Number(participants[participantId].confusaorange)
        soma += participant;
    }
    media = soma / localStorage.length
    arrayfinal.push(media)

    //interesse
    soma = 0;
    for (let participantId in participants) {
        let participant = Number(participants[participantId].interesserange)
        soma += participant;
    }
    media = soma / localStorage.length
    arrayfinal.push(media)

    return arrayfinal
}

const experiencia_score = calcularMedias();

// Criação do Bar Chart
const experienciasBarCtx = document.getElementById("experienciasBarChart").getContext("2d");
new Chart(experienciasBarCtx, {
    type: 'bar',
    data: {
        labels: experiencia_labels,
        datasets: [{
            label: 'Pontuações Médias Experiências',
            data: experiencia_score,
            backgroundColor: [
                'rgba(255, 99, 132, 0.2)',
                'rgba(255, 159, 64, 0.2)',
                'rgba(255, 205, 86, 0.2)',
                'rgba(75, 192, 192, 0.2)'],
            borderColor: 'rgba(255,255,255)',
            borderWidth: 1
        }]
    },
    options: {
        scales: {
            y: {
                beginAtZero: true,
                max: 5
            }
        }
    }
});

const genderLabels = ["Homem", "Outro", "Mulher"];

function getGenders() {
    let arrayfinal = [];
    let male = 0, female = 0, other = 0;
    const participants = convertLocalStorageToObject();
    for (let participantId in participants) {
        let participant = participants[participantId].gender
        if (participant == "Masculino") {
            male++;
        } else if (participant == "Feminino") {
            female++;
        } else {
            other++;
        }
    }
    arrayfinal.push(male);
    arrayfinal.push(other);
    arrayfinal.push(female);
    return arrayfinal;
}

const genderData = getGenders();

// Criação do Donut Chart
const genderDonutCtx = document.getElementById("genderDonutChart").getContext("2d");
new Chart(genderDonutCtx, {
    type: 'doughnut',
    data: {
        labels: genderLabels,
        datasets: [{
            data: genderData,
            backgroundColor: [
                'rgba(54, 162, 235, 0.5)', // Azul para "Male"
                'rgba(255, 206, 86, 0.5)',  // Rosa para "Non-binary"
                'rgba(255, 99, 132, 0.5)'   // Laranja para "Female"
            ],
            borderColor: [
                'rgba(54, 162, 235, 1)',
                'rgba(255, 206, 86, 1)',
                'rgba(255, 99, 132, 1)'
            ],
            borderWidth: 1
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                position: 'top'
            }
        }
    }
});

const sus_labels = ["Freq. de Uso", "Complexidade", "Facilidade", "Necessidade ajuda", "Implementação", "Inconsistências", "Vel. aprendizagem", "Complexidade", "Conforto", "Sabedoria prévia"];

function calcularMediasSUS() {
    let arrayfinal = [];
    //SUS1
    const participants = convertLocalStorageToObject();
    let soma = 0;
    for (let participantId in participants) {
        let participant = Number(participants[participantId].AVfrequencia)
        soma += participant;
    }
    let media = soma / localStorage.length
    arrayfinal.push(media)

    //SUS2
    soma = 0;
    for (let participantId in participants) {
        let participant = Number(participants[participantId].AVcomplexidade)
        soma += participant;
    }
    media = soma / localStorage.length
    arrayfinal.push(media)

    //SUS3
    soma = 0;
    for (let participantId in participants) {
        let participant = Number(participants[participantId].AVfacilidade)
        soma += participant;
    }
    media = soma / localStorage.length
    arrayfinal.push(media)

    //SUS4
    soma = 0;
    for (let participantId in participants) {
        let participant = Number(participants[participantId].AVajuda)
        soma += participant;
    }
    media = soma / localStorage.length
    arrayfinal.push(media)

    //SUS5
    soma = 0;
    for (let participantId in participants) {
        let participant = Number(participants[participantId].AVintegracao)
        soma += participant;
    }
    media = soma / localStorage.length
    arrayfinal.push(media)

    //SUS6
    soma = 0;
    for (let participantId in participants) {
        let participant = Number(participants[participantId].AVinconsistencias)
        soma += participant;
    }
    media = soma / localStorage.length
    arrayfinal.push(media)

    //SUS7
    soma = 0;
    for (let participantId in participants) {
        let participant = Number(participants[participantId].AVaprender)
        soma += participant;
    }
    media = soma / localStorage.length
    arrayfinal.push(media)

    //SUS8
    soma = 0;
    for (let participantId in participants) {
        let participant = Number(participants[participantId].AVutilizacao)
        soma += participant;
    }
    media = soma / localStorage.length
    arrayfinal.push(media)

    //SUS9
    soma = 0;
    for (let participantId in participants) {
        let participant = Number(participants[participantId].AVconforto)
        soma += participant;
    }
    media = soma / localStorage.length
    arrayfinal.push(media)

    //SUS10
    soma = 0;
    for (let participantId in participants) {
        let participant = Number(participants[participantId].AVlidar)
        soma += participant;
    }
    media = soma / localStorage.length
    arrayfinal.push(media)

    return arrayfinal
}

const SUS_score = calcularMediasSUS();

// Criação do Bar Chart
const SUSBarCtx = document.getElementById("SusBarChart").getContext("2d");
new Chart(SUSBarCtx, {
    type: 'bar',
    data: {
        labels: sus_labels,
        datasets: [{
            label: 'Pontuação Média de avaliações',
            data: SUS_score,
            backgroundColor: [
                'rgba(255, 99, 132, 0.2)',
                'rgba(255, 159, 64, 0.2)',
                'rgba(255, 205, 86, 0.2)',
                'rgba(75, 192, 192, 0.2)',
                'rgba(54, 162, 235, 0.2)',
                'rgba(153, 102, 255, 0.2)',
                'rgba(201, 203, 207, 0.2)',
                'rgba(255, 120, 150, 0.2)',
                'rgba(100, 180, 250, 0.2)',
                'rgba(180, 255, 110, 0.2)'
            ],
            borderColor: 'rgba(255,255,255)',
            borderWidth: 1
        }]
    },
    options: {
        scales: {
            y: {
                beginAtZero: true,
                max: 5
            }
        }
    }
});