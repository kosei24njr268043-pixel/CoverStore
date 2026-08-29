// ==========================================
// Cover Store Hero Slider
// ==========================================

const slides = document.querySelectorAll(".hero-slide");
const dots = document.querySelectorAll(".dot");
const progressBar = document.querySelector(".hero-progress-bar");

let current = 0;
let slideTimer;


// ==========================================
// スライダーが存在するページだけ実行
// ==========================================

if(slides.length > 0){

    // --------------------
    // スライド表示
    // --------------------

    function showSlide(index){

        slides.forEach(slide => {

            slide.classList.remove("active");

        });


        slides[index].classList.add("active");


        // --------------------
        // ドット更新
        // --------------------

        dots.forEach(dot => {

            dot.classList.remove("active");

        });


        if(dots[index]){

            dots[index].classList.add("active");

        }


        // --------------------
        // プログレスバー
        // --------------------

        if(progressBar){

            progressBar.style.transition = "none";

            progressBar.style.width = "0%";


            // ブラウザに反映させてからアニメーション開始
            requestAnimationFrame(() => {

                requestAnimationFrame(() => {

                    progressBar.style.transition =
                        "width 5s linear";

                    progressBar.style.width = "100%";

                });

            });

        }

    }


    // ==========================================
    // 自動スライド
    // ==========================================

    function startSlider(){

        clearInterval(slideTimer);


        slideTimer = setInterval(() => {

            current++;


            if(current >= slides.length){

                current = 0;

            }


            showSlide(current);

        },5000);

    }


    // ==========================================
    // 次のスライド
    // ==========================================

    function nextSlide(){

        current++;


        if(current >= slides.length){

            current = 0;

        }


        showSlide(current);

        startSlider();

    }


    // ==========================================
    // 前のスライド
    // ==========================================

    function prevSlide(){

        current--;


        if(current < 0){

            current = slides.length - 1;

        }


        showSlide(current);

        startSlider();

    }


    // ==========================================
    // ▶ ボタン
    // ==========================================

    const nextButtons =
        document.querySelectorAll(".next-slide");


    nextButtons.forEach(button => {

        button.addEventListener(
            "click",
            event => {

                event.preventDefault();

                event.stopPropagation();

                nextSlide();

            }
        );

    });


    // ==========================================
    // ◀ ボタン
    // ==========================================

    const prevButtons =
        document.querySelectorAll(".prev-slide");


    prevButtons.forEach(button => {

        button.addEventListener(
            "click",
            event => {

                event.preventDefault();

                event.stopPropagation();

                prevSlide();

            }
        );

    });


    // ==========================================
    // ドット
    // ==========================================

    dots.forEach((dot, index) => {

        dot.addEventListener(
            "click",
            event => {

                event.preventDefault();

                event.stopPropagation();


                current = index;

                showSlide(current);

                startSlider();

            }
        );

    });


    // ==========================================
    // 初期表示
    // ==========================================

    showSlide(current);

    startSlider();

}


// ==========================================
// Cover Store Favorites
// ==========================================


// --------------------
// お気に入りボタンを取得
// --------------------

const favoriteButtons = document.querySelectorAll(
    ".favorite-btn, .product-favorite-btn"
);


// --------------------
// 保存されているお気に入りを取得
// --------------------

let favorites =
    JSON.parse(
        localStorage.getItem("coverStoreFavorites")
    ) || [];


// --------------------
// ハートの表示を更新
// --------------------

function updateFavorite(button, isFavorite){

    const heart = button.querySelector("img");


    if(!heart){

        return;

    }


    if(isFavorite){

        button.classList.add("active");

        heart.src =
            "images/塗り潰しハート.png";

    }else{

        button.classList.remove("active");

        heart.src =
            "images/中抜きハート.png";

    }

}


// --------------------
// 初期状態を反映
// --------------------

favoriteButtons.forEach(button => {

    const product =
        button.dataset.product;


    const isFavorite =
        favorites.includes(product);


    updateFavorite(
        button,
        isFavorite
    );

});


// --------------------
// クリック処理
// --------------------

favoriteButtons.forEach(button => {

    button.addEventListener(
        "click",
        event => {

            event.preventDefault();

            event.stopPropagation();


            const product =
                button.dataset.product;


            // --------------------
            // お気に入り解除
            // --------------------

            if(favorites.includes(product)){

                favorites =
                    favorites.filter(
                        item => item !== product
                    );


                updateFavorite(
                    button,
                    false
                );

            }


            // --------------------
            // お気に入り追加
            // --------------------

            else{

                favorites.push(product);


                updateFavorite(
                    button,
                    true
                );

            }


            // --------------------
            // localStorageに保存
            // --------------------

            localStorage.setItem(
                "coverStoreFavorites",
                JSON.stringify(favorites)
            );

        }
    );

});