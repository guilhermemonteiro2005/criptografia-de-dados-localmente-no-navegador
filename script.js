document.getElementById('dataForm').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    
    const data = { name, email };
    const encryptedData = encryptData(data);
    
    saveToLocalStorage(encryptedData);
    alert('Dados salvos com sucesso!');
});

document.getElementById('exportButton').addEventListener('click', function() {
    const encryptedData = localStorage.getItem('encryptedData');
    if (encryptedData) {
        const blob = new Blob([encryptedData], { type: 'text/plain;charset=utf-8' });
        saveAs(blob, 'dados_criptografados.txt');
        alert('Dados exportados com sucesso!');
    } else {
        alert('Nenhum dado para exportar.');
    }
});

function encryptData(data) {
    const key = CryptoJS.enc.Utf8.parse('1234567890123456'); 
    const iv = CryptoJS.enc.Utf8.parse('1234567890123456'); 
    
    const encrypted = CryptoJS.AES.encrypt(JSON.stringify(data), key, { iv: iv });
    return encrypted.toString();
}

function saveToLocalStorage(data) {
    localStorage.setItem('encryptedData', data);
}