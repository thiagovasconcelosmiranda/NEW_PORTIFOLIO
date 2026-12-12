(function () {
    window.addEventListener('load', () => {
        if(!document.querySelector('#check-option')) return;
        
        document.querySelector('#check-option').addEventListener('click', () => {
            const ulOptions = document.querySelector('nav ul');

            if (ulOptions.classList.contains('active-option')) {
                ulOptions.classList.remove('active-option');
            } else {
                ulOptions.classList.add('active-option');
            }
        });

        const whatsapp = document.querySelector('.whatsapp');

        document.addEventListener('scroll', () => {
            if (window.scrollY > 691.1111450195312) {
                whatsapp.classList.add('active-whatsapp');
                whatsapp.classList.remove('disabled-whatsapp');

            } else if (window.scrollY < 691.1111450195312) {
                whatsapp.classList.add('disabled-whatsapp');
                whatsapp.classList.remove('active-whatsapp');
            }
        });

    });
}());
