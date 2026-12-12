import { Request, Response } from "express";


export const getDescriptionProject = (req: Request, res: Response) => {
    const id: any = req.params.id;

     if (!/^\d+$/.test(id)) {
        return res.redirect(req.get('Referer') || '/');
    }

    const viewHeader: boolean = false;
    const viewFooter: boolean = false;

    //dados temporarrios ou teste
    const list = [
        {
            id: 1,
            title: 'Projeto 1',
            description: `Desenvolvi um aplicativo de controle remoto para Android TV, permitindo que o usuário transforme seu smartphone em um controle inteligente, com comunicação através da rede Wi-Fi local. Descoberta automática de dispositivos Android TV conectados à mesma rede Wi-Fi. Conexão e comunicação entre smartphone e televisão. Controle de navegação, volume, reprodução e pausa. Acesso rápido aos aplicativos instalados na TV. Interface moderna, intuitiva e responsiva. Integração entre aplicativo mobile e serviços de comunicação.`,
            img: 'controle.png'
        },

        {
            id: 2,
            title: 'Projeto 2',
            description: `Conexão inteligente
            O aplicativo identifica dispositivos compatíveis na rede Wi-Fi, facilitando a descoberta e a conexão com a televisão.`,
            img: 'controle.png'
        },

        {
            id: 3,
            title: 'Projeto 3',
            description: `Conexão inteligente
            O aplicativo identifica dispositivos compatíveis na rede Wi-Fi, facilitando a descoberta e a conexão com a televisão.`,
            img: 'controle.png'
        },
    ]

    res.render('project-description', { id, viewHeader, viewFooter, list });
}

