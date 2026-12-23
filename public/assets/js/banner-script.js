(function () {
    window.addEventListener('load', () => {

        const querySelector = (query, type = null) => {
            if (type)
                return type.querySelector(query);

            return document.querySelector(query);
        }
        if (!querySelector('.banner')) return;


        const banner = querySelector(' .banner .banner-image');
        banner.style.background = `linear-gradient(rgba(0, 0, 0, 0.8),
                    rgba(0, 0, 0, 0.8)), url('assets/images/${selectImage()}')`;
        banner.style.backgroundSize = 'cover';
        banner.style.backgroundRepeat = 'none';
        banner.style.backgroundPosition = 'bottom';
        banner.style.zIndex = '-1'

        function selectImage() {
            const date = new Date();
            var listBanner = ['banner1.jpg', 'banner2.jpg'];

            if (date.getDate() % 2 === 0) {
                return (listBanner[0]);
            } else {
                return (listBanner[1]);
            }

        }
    });
}());