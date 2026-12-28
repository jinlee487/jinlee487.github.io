// Uses bundled images: a static site cannot keep an Unsplash API key private.
const IMAGE_DIR = '/assets/unsplash-simple-blog/images/';
const images = [
    'art-design-1.jpg', 'art-design-2.jpg', 'art-design-3.jpg',
    'art-design-4.jpg', 'art-design-5.jpg', 'art-design-6.jpg',
    'blog-p-1.jpg', 'blog-p-2.jpg', 'blog-p-3.jpg',
    'blog-p-4.jpg', 'blog-p-5.jpg', 'blog-p-6.jpg'
];
const designList = document.getElementById('design');
const imageDetails = document.querySelector('.image-details');
const imageDetailsContent = document.querySelector('.image-details-content');

designList.addEventListener('click', (e) => {
    const item = e.target.closest('.design-img');
    if(item) showImage(item.querySelector('img').getAttribute('src'));
});
document.getElementById('image-close-btn').addEventListener('click', () => {
    imageDetails.classList.remove('showImage');
    document.body.style.overflow = 'auto';
});

function createImage(src){
    const img = document.createElement('img');
    img.src = src;
    img.alt = '';
    return img;
}

function loadImages(){
    const content = designList.querySelector('.design-content');
    images.forEach(name => {
        const item = document.createElement('div');
        item.className = 'design-item';
        const wrapper = document.createElement('div');
        wrapper.className = 'design-img';
        wrapper.appendChild(createImage(IMAGE_DIR + name));
        item.appendChild(wrapper);
        content.appendChild(item);
    });
}

function showImage(src){
    const wrapper = document.createElement('div');
    wrapper.className = 'image-img';
    wrapper.appendChild(createImage(src));
    imageDetailsContent.replaceChildren(wrapper);
    imageDetails.classList.add('showImage');
    document.body.style.overflow = 'hidden';
}

document.getElementsByTagName('header')[0].style.background =
    `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url("${IMAGE_DIR}banner-bg.jpg") center/cover no-repeat fixed`;
loadImages();
