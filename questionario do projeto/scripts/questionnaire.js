const formQuestionnaireP1 = document.getElementById("questionnaire_pt1");

document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("characterization-form");

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const formData = getFormData();

        saveDataToLocalStorage(formData);

        // alert("Respostas submetidas com sucesso!");
        location.href = "questionnaire_pt2.html";
    });
});


function getFormData() {
    const age = document.querySelector('input[name="age"]:checked')?.value;
    const gender = document.querySelector('input[name="gender"]:checked')?.value;
    const galeryFrequency = document.querySelector('input[name="galery-frequency"]:checked')?.value;

    const galery1 = document.querySelector('select[name="galery1"]')?.value;
    const galery2 = document.querySelector('select[name="galery2"]')?.value;
    const galery3 = document.querySelector('select[name="galery3"]')?.value;

    const otherGalerys = document.querySelector('input[name="other-galerys"]:checked')?.value;
    const otherGalerysText = document.getElementById("other-galerys-text").value;

    return {
        age,
        gender,
        galeryFrequency,
        galery1,
        galery2,
        galery3,
        otherGalerys,
        otherGalerysText
    };
}


function saveDataToLocalStorage(data) {
    const participantId = localStorage.getItem("currentParticipant") || Date.now();
    localStorage.setItem("currentParticipant", participantId);

    // Recupera as respostas anteriores, se existirem
    const previousData = JSON.parse(localStorage.getItem(`participant_${participantId}`)) || {};

    // Mescla as novas respostas com as antigas
    const updatedData = { ...previousData, ...data };

    // Salva os dados atualizados no localStorage
    localStorage.setItem(`participant_${participantId}`, JSON.stringify(updatedData));
}


document.addEventListener("DOMContentLoaded", function () {
    const otherGalerysYes = document.getElementById("yes");
    const otherGalerysNo = document.getElementById("no");
    const otherGalerysText = document.getElementById("other-galerys-text");

    function toggleOtherGalerysText() {
        otherGalerysText.style.display = otherGalerysYes.checked ? "block" : "none";
    }

    otherGalerysYes.addEventListener("change", toggleOtherGalerysText);
    otherGalerysNo.addEventListener("change", toggleOtherGalerysText);

    otherGalerysText.style.display = "none";
});

document.addEventListener("DOMContentLoaded", function () {
    const galery1 = document.querySelector('select[name="galery1"]');
    const galery2 = document.querySelector('select[name="galery2"]');
    const galery3 = document.querySelector('select[name="galery3"]');

    function updateGalerysOptions() {
        const selectedGalerys = [galery1.value, galery2.value, galery3.value];

        [galery1, galery2, galery3].forEach((selectElement, index) => {
            resetOptions(selectElement);

            selectedGalerys.forEach((selected, i) => {
                if (selected && i !== index) {
                    disableOption(selectElement, selected);
                }
            });
        });
    }

    function disableOption(selectElement, valueToDisable) {
        Array.from(selectElement.options).forEach(option => {
            if (option.value === valueToDisable) {
                option.disabled = true;
            }
        });
    }

    function resetOptions(selectElement) {
        Array.from(selectElement.options).forEach(option => option.disabled = false);
    }

    galery1.addEventListener("change", updateGalerysOptions);
    galery2.addEventListener("change", updateGalerysOptions);
    galery3.addEventListener("change", updateGalerysOptions);

    updateGalerysOptions();
});

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

document.addEventListener("DOMContentLoaded", function () {
    const tarefasForm = document.getElementById("Tarefas-form");

    tarefasForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const formData = getTarefasFormData();

        saveDataToLocalStorage(formData);

        location.href = "questionnaire_pt3.html";
    });
});

function getTarefasFormData() {
    const explorarText = document.getElementById("explorar-text").value;
    const pesquisaCategoriasText = document.getElementById("pesquisa-categorias-text").value;
    const pesquisaCorText = document.getElementById("pesquisa-cor-text").value;
    const pesquisaImagensHistogramaText = document.getElementById("pesquisa-imagens-histograma-text").value;
    const comparacaoText = document.getElementById("pesquisa-adequada-semelhates-text").value;

    return {
        explorarText,
        pesquisaCategoriasText,
        pesquisaCorText,
        pesquisaImagensHistogramaText,
        comparacaoText
    };
}

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

document.addEventListener("DOMContentLoaded", function () {
    const tarefasForm = document.getElementById("Avaliação-global-form");

    tarefasForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const formData = getAvaliaçãoFormData();

        saveDataToLocalStorage(formData);

        localStorage.removeItem("currentParticipant");

        location.href = "index.html";
    });
});

function getAvaliaçãoFormData() {
    const AVfrequencia = document.querySelector('input[name="frequenciaRadioOptions"]:checked')?.value;
    const AVcomplexidade = document.querySelector('input[name="complexidadeRadioOptions"]:checked')?.value;
    const AVfacilidade = document.querySelector('input[name="facilidadeRadioOptions"]:checked')?.value;
    const AVajuda = document.querySelector('input[name="ajudaRadioOptions"]:checked')?.value;
    const AVintegracao = document.querySelector('input[name="integracaoRadioOptions"]:checked')?.value;
    const AVinconsistencias = document.querySelector('input[name="inconsistenciasRadioOptions"]:checked')?.value;
    const AVaprender = document.querySelector('input[name="aprenderRadioOptions"]:checked')?.value;
    const AVutilizacao = document.querySelector('input[name="utilizacaoRadioOptions"]:checked')?.value;
    const AVconforto = document.querySelector('input[name="confortoRadioOptions"]:checked')?.value;
    const AVlidar = document.querySelector('input[name="lidarRadioOptions"]:checked')?.value;

    const eficienterange = document.getElementById("eficienteRange2").value;
    const facilrange = document.getElementById("facilRange2").value;
    const confusaorange = document.getElementById("confusaoRange2").value;
    const interesserange = document.getElementById("interesseRange2").value;

    //const oddScores = [AVfrequencia, AVfacilidade, AVinconsistencias, AVutilizacao, AVlidar];
    //const evenScores = [AVcomplexidade, AVajuda, AVintegracao, AVaprender, AVconfianca];

    //const susScore = calculateSUSScore(oddScores, evenScores);

    return {
        AVfrequencia,
        AVcomplexidade,
        AVfacilidade,
        AVajuda,
        AVintegracao,
        AVinconsistencias,
        AVaprender,
        AVutilizacao,
        AVconforto,
        AVlidar,
        eficienterange,
        facilrange,
        confusaorange,
        interesserange,
    };
}