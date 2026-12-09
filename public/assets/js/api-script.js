(function () {
    window.addEventListener('load', function () {
        //const username = 'seu-usuario'; // Coloque seu usuário do GitHub aqui


        async function apiGit() {
            const res = await fetch('https://api.github.com/users/thiagovasconcelosmiranda', {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                     'Authorization': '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'
                }
            });
            const json = await res.json();
            return json;
        }

        apiGit()

            .then(data => {
                //count repositories
                const repositories = document.querySelector('.repositories');
                const experience = document.querySelector('.experience');

                repositories.setAttribute('data-qtd', data.public_repos);
                repositories.textContent = data.public_repos;

                experience.setAttribute('data-qtd', experienceCount(data.created_at));
                experience.textContent = experienceCount(data.created_at);

            })
            .catch(error => {
                console.error('Erro ao buscar dados do GitHub:', error);
                alert('Erro ao buscar dados do GitHub! Verifique o log do console para mais detalhes.');
            });


        function experienceCount(created_at) {
            //count experience years
            const dataCreate = new Date(created_at);
            const dataAtual = new Date();
            let years = dataAtual.getFullYear() - dataCreate.getFullYear();
            return years;
        }

    });

}());