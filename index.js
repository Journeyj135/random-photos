const imageContainerEl = document.querySelector('.image-container');
const btn = document.querySelector('.btn');

btn.addEventListener('click', () => {
    const imgNumber = 10;
    addNewImages(imgNumber);
});


function addNewImages(num){
    for(let index = 0; index < num; index++) {
        const createImgEl = document.createElement('img');
         createImgEl.src = `https://picsum.photos/300?random=${Math.floor(
            Math.random() * 1999
        )}`;

        imageContainerEl.appendChild(createImgEl);
    }
};