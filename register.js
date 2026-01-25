// === GESTION DU FORMULAIRE D'INSCRIPTION ===

document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('register-form');
  const fullNameInput = document.getElementById('full-name');
  const studentIdInput = document.getElementById('student-id');
  const emailInput = document.getElementById('email');
  const phoneInput = document.getElementById('phone');
  const gradeSelect = document.getElementById('grade');
  const schoolInput = document.getElementById('school');
  const passwordInput = document.getElementById('password');
  const confirmPasswordInput = document.getElementById('confirm-password');
  const subjectsCheckboxes = document.querySelectorAll('input[name="subjects"]');
  const termsCheckbox = document.getElementById('terms');
  const messageDiv = document.getElementById('register-message');
  
  // Éléments pour les messages d'erreur
  const fullNameError = document.getElementById('full-name-error');
  const studentIdError = document.getElementById('student-id-error');
  const emailError = document.getElementById('email-error');
  const phoneError = document.getElementById('phone-error');
  const gradeError = document.getElementById('grade-error');
  const schoolError = document.getElementById('school-error');
  const passwordError = document.getElementById('password-error');
  const confirmPasswordError = document.getElementById('confirm-password-error');
  const subjectsError = document.getElementById('subjects-error');
  const termsError = document.getElementById('terms-error');
  
  // Éléments pour les exigences du mot de passe
  const passwordRequirements = document.getElementById('password-requirements');
  const reqLength = document.getElementById('req-length');
  const reqUppercase = document.getElementById('req-uppercase');
  const reqLowercase = document.getElementById('req-lowercase');
  const reqNumber = document.getElementById('req-number');

  // Données des utilisateurs enregistrés (dans un cas réel, ce serait dans une base de données)
  let registeredUsers = JSON.parse(localStorage.getItem('tutoQuebec_users')) || [];

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    resetErrors();
    
    // Validation du formulaire
    let isValid = true;

    // Validation du nom complet
    if (!fullNameInput.value.trim()) {
      fullNameError.textContent = 'Veuillez entrer votre nom complet.';
      isValid = false;
    } else if (fullNameInput.value.trim().split(' ').length < 2) {
      fullNameError.textContent = 'Veuillez entrer votre nom et prénom.';
      isValid = false;
    }

    // Validation du numéro d'étudiant
    if (!studentIdInput.value.trim()) {
      studentIdError.textContent = 'Veuillez entrer votre numéro d\'étudiant.';
      isValid = false;
    } else if (!validateStudentId(studentIdInput.value.trim())) {
      studentIdError.textContent = 'Format de numéro d\'étudiant invalide. Utilisez ETU suivi de 3 chiffres (ex: ETU001).';
      isValid = false;
    } else if (isStudentIdTaken(studentIdInput.value.trim())) {
      studentIdError.textContent = 'Ce numéro d\'étudiant est déjà utilisé.';
      isValid = false;
    }

    // Validation de l'email
    if (!emailInput.value.trim()) {
      emailError.textContent = 'Veuillez entrer votre adresse courriel.';
      isValid = false;
    } else if (!validateEmail(emailInput.value.trim())) {
      emailError.textContent = 'Veuillez entrer une adresse courriel valide.';
      isValid = false;
    } else if (isEmailTaken(emailInput.value.trim())) {
      emailError.textContent = 'Cette adresse courriel est déjà utilisée.';
      isValid = false;
    }

    // Validation du téléphone
    if (!phoneInput.value.trim()) {
      phoneError.textContent = 'Veuillez entrer votre numéro de téléphone.';
      isValid = false;
    } else if (!validatePhone(phoneInput.value.trim())) {
      phoneError.textContent = 'Veuillez entrer un numéro de téléphone valide.';
      isValid = false;
    }

    // Validation du niveau scolaire
    if (!gradeSelect.value) {
      gradeError.textContent = 'Veuillez sélectionner votre niveau scolaire.';
      isValid = false;
    }

    // Validation de l'école
    if (!schoolInput.value.trim()) {
      schoolError.textContent = 'Veuillez entrer le nom de votre école.';
      isValid = false;
    }

    // Validation du mot de passe
    const passwordValid = validatePassword(passwordInput.value);
    if (!passwordInput.value) {
      passwordError.textContent = 'Veuillez choisir un mot de passe.';
      isValid = false;
    } else if (!passwordValid.isValid) {
      passwordError.textContent = 'Le mot de passe ne répond pas à toutes les exigences.';
      isValid = false;
    }

    // Validation de la confirmation du mot de passe
    if (!confirmPasswordInput.value) {
      confirmPasswordError.textContent = 'Veuillez confirmer votre mot de passe.';
      isValid = false;
    } else if (passwordInput.value !== confirmPasswordInput.value) {
      confirmPasswordError.textContent = 'Les mots de passe ne correspondent pas.';
      isValid = false;
    }

    // Validation des matières
    const selectedSubjects = Array.from(subjectsCheckboxes).filter(cb => cb.checked).map(cb => cb.value);
    if (selectedSubjects.length === 0) {
      subjectsError.textContent = 'Veuillez sélectionner au moins une matière à améliorer.';
      isValid = false;
    }

    // Validation des conditions d'utilisation
    if (!termsCheckbox.checked) {
      termsError.textContent = 'Vous devez accepter les conditions d\'utilisation.';
      isValid = false;
    }

    if (!isValid) {
      return;
    }

    // Création du compte
    const newUser = {
      id: studentIdInput.value.trim().toUpperCase(),
      name: fullNameInput.value.trim(),
      email: emailInput.value.trim().toLowerCase(),
      phone: phoneInput.value.trim(),
      grade: gradeSelect.value,
      school: schoolInput.value.trim(),
      subjects: selectedSubjects,
      password: passwordInput.value,
      registrationDate: new Date().toISOString(),
      isActive: true
    };

    registeredUsers.push(newUser);
    localStorage.setItem('tutoQuebec_users', JSON.stringify(registeredUsers));

    showMessage('Inscription réussie ! Redirection...', 'success');
    
    // Redirection vers la page de connexion après 2 secondes
    setTimeout(() => {
      window.location.href = 'login.html';
    }, 2000);
  });

  // Validation en temps réel du mot de passe
  passwordInput.addEventListener('input', function() {
    const password = passwordInput.value;
    const validation = validatePassword(password);
    
    updatePasswordRequirements(validation);
    
    if (password && !validation.isValid) {
      passwordError.textContent = 'Le mot de passe ne répond pas à toutes les exigences.';
    } else {
      passwordError.textContent = '';
    }

    // Vérifier si la confirmation correspond
    if (confirmPasswordInput.value && password !== confirmPasswordInput.value) {
      confirmPasswordError.textContent = 'Les mots de passe ne correspondent pas.';
    } else {
      confirmPasswordError.textContent = '';
    }
  });

  // Validation en temps réel de la confirmation du mot de passe
  confirmPasswordInput.addEventListener('input', function() {
    if (passwordInput.value !== confirmPasswordInput.value) {
      confirmPasswordError.textContent = 'Les mots de passe ne correspondent pas.';
    } else {
      confirmPasswordError.textContent = '';
    }
  });

  // Validation en temps réel du numéro d'étudiant
  studentIdInput.addEventListener('input', function() {
    const studentId = studentIdInput.value.trim();
    if (studentId && !validateStudentId(studentId)) {
      studentIdError.textContent = 'Format de numéro d\'étudiant invalide.';
    } else if (studentId && isStudentIdTaken(studentId)) {
      studentIdError.textContent = 'Ce numéro d\'étudiant est déjà utilisé.';
    } else {
      studentIdError.textContent = '';
    }
  });

  // Validation en temps réel de l'email
  emailInput.addEventListener('input', function() {
    const email = emailInput.value.trim();
    if (email && !validateEmail(email)) {
      emailError.textContent = 'Adresse courriel invalide.';
    } else if (email && isEmailTaken(email)) {
      emailError.textContent = 'Cette adresse courriel est déjà utilisée.';
    } else {
      emailError.textContent = '';
    }
  });

  // Afficher les exigences du mot de passe au focus
  passwordInput.addEventListener('focus', function() {
    passwordRequirements.style.display = 'block';
  });

  passwordInput.addEventListener('blur', function() {
    if (!passwordInput.value) {
      passwordRequirements.style.display = 'none';
    }
  });

  // Fonctions utilitaires
  function validateStudentId(id) {
    const regex = /^ETU\d{3}$/i;
    return regex.test(id);
  }

  function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }

  function validatePhone(phone) {
    // Accepte différents formats de téléphone
    const regex = /^[\+]?[\d\s\-\(\)]{10,}$/;
    return regex.test(phone.replace(/\s/g, ''));
  }

  function validatePassword(password) {
    const requirements = {
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /\d/.test(password)
    };

    const isValid = Object.values(requirements).every(req => req === true);

    return {
      isValid,
      requirements
    };
  }

  function updatePasswordRequirements(validation) {
    reqLength.classList.toggle('valid', validation.requirements.length);
    reqUppercase.classList.toggle('valid', validation.requirements.uppercase);
    reqLowercase.classList.toggle('valid', validation.requirements.lowercase);
    reqNumber.classList.toggle('valid', validation.requirements.number);
  }

  function isStudentIdTaken(studentId) {
    return registeredUsers.some(user => user.id.toLowerCase() === studentId.toLowerCase());
  }

  function isEmailTaken(email) {
    return registeredUsers.some(user => user.email.toLowerCase() === email.toLowerCase());
  }

  function showMessage(text, type) {
    messageDiv.textContent = text;
    messageDiv.className = type;
  }

  function resetErrors() {
    fullNameError.textContent = '';
    studentIdError.textContent = '';
    emailError.textContent = '';
    phoneError.textContent = '';
    gradeError.textContent = '';
    schoolError.textContent = '';
    passwordError.textContent = '';
    confirmPasswordError.textContent = '';
    subjectsError.textContent = '';
    termsError.textContent = '';
    messageDiv.textContent = '';
    messageDiv.className = '';
  }
});