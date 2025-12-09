//validacion de Formulario
const submitFunction = (event) => {
    if (!formValidation()){
        event.preventDefault();
    }else{
        event.preventDefault();
        alert(
            'Los datos enviados fueron: \n'+
            'Nombre: '+document.getElementById('name').value+'\n'+
            'Apellido: '+document.getElementById('lastname').value+'\n'+
            'Nro. de documento: '+document.getElementById('id').value+'\n'+
            'Email: '+document.getElementById('email').value+'\n'+
            'Edad: '+document.getElementById('age').value+'\n'+
            'Actividad: '+document.getElementById('activity').value+'\n'+
            'Nivel de estudio: '+document.getElementById('education').value+'\n'
        );
    };
};

document.getElementById('form').addEventListener('submit', submitFunction);

function formValidation (){
    //validation text 
    const textField = document.querySelectorAll('input[type="text"]');
    let correctValidation = true;
    textField.forEach(field => {
        let failureField = document.getElementById('failure' + field.id.charAt(0).toUpperCase() + field.id.slice(1));
        if(field.value.length == ''){
            showFault(failureField,'¡Este campo es obligatorio!');
            correctValidation = false;
        }else if(field.value.length > 0 && field.value.length < 3){
            showFault(failureField, '¡Este campo debe contener al menos 3 caracteres!');
            correctValidation = false;
        }else{
            hideFault(failureField);
        };
    });
    //validation id
    const idField = document.getElementById('id');
    let idFault = document.getElementById('failureId');
    if (idField.value.length == ''){
        showFault(idFault,'¡Este campo es obligatorio!');
        correctValidation = false;
    }else if (idField.value.length < 8){
        showFault(idFault,'¡Este campo debe contener 8 caracteres!');
        correctValidation = false;
    }else{
        hideFault(idFault);
    };
    //validation email
    const emailField = document.getElementById('email');
    let emailFault = document.getElementById('failureEmail');
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailField.value)){
        hideFault(emailFault);
    }else{
        showFault(emailFault,'¡Ingrese una direccion de correo electronico valida!');
    };
    //validation age
    const ageField = document.getElementById('age');
    let ageFault = document.getElementById('failureAge');
    if (ageField.value < 18){
        showFault(ageFault,'¡Debes tener mas de 18 años para completar este formulario!');
        correctValidation = false;
    }else{
        hideFault(ageFault);
    };
    //validation activity
    const activityField = document.getElementById('activity');
    let activityFault = document.getElementById('failureActivity');
    if (activityField.value == ''){
      showFault(activityFault,'Por favor, selecciona una actividad');
      correctValidation = false;  
    }else{
        hideFault(activityFault);
    };
    //validation education
    const educationField = document.getElementById('education');
    let educationFault = document.getElementById('failureEducation');
    if (educationField.value == '') {
      showFault(educationFault,'Por favor, selecciona tu nivel educativo');
      correctValidation = false;  
    } else {
        hideFault(educationFault);
    };
    //validation terms
    const termsField = document.getElementById('terms');
    let termsFault = document.getElementById('failureTerms');
    if (!termsField.checked) {
      showFault(termsFault,'¡Debes aceptar los terminos y condiciones!');
      correctValidation = false;  
    } else {
        hideFault(termsFault);
    };
    return correctValidation;
};

const showFault = (element,message) => {
    element.textContent = message;
    element.style.display = "block";
};
const hideFault = (element) => {
    element.textContent = ' ';
    element.style.display = "none";
};

