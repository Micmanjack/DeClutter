function cleanUrl() {
    const inputElement = document.getElementById('messy-url-input');
    const resultElement = document.getElementById('clean-url-result');
    const messyUrl = inputElement.value.trim();

    if (!messyUrl) {
        resultElement.value = "Paste a URL above to see the clean result instantly...";
        return;
    }

    const questionMarkIndex = messyUrl.indexOf('?');

    let cleanResult = messyUrl;

    if (questionMarkIndex !== -1) {
        cleanResult = messyUrl.substring(0, questionMarkIndex);
    }

    resultElement.value = cleanResult;
}

function copyUrl() {
    const resultElement = document.getElementById('clean-url-result');
    
    resultElement.select();
    resultElement.setSelectionRange(0, 99999); 

    navigator.clipboard.writeText(resultElement.value)
        .then(() => {
            const copyButton = document.getElementById('copy-button');
            const originalHTML = copyButton.innerHTML;
            copyButton.innerHTML = '<span class="copy-icon">✅</span> Copied!';
            
            setTimeout(() => {
                copyButton.innerHTML = originalHTML;
            }, 1500);
        })
        .catch(err => {
            console.error('Could not copy text: ', err);
            alert('Failed to copy text. Please try manually.');
        });
}

window.onclick = function(event) {
    const modal = document.getElementById('info-modal');
    if (event.target === modal) {
        modal.style.display = "none";
    }
}

function toggleModal(show) {
    const modal = document.getElementById('info-modal');
    if (show) {
        modal.style.display = 'block';
    } else {
        modal.style.display = 'none';
    }
}