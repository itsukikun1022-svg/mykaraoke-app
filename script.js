// ===== 要素を取得 =====
const menuButton = document.getElementById("menuButton");
const menu = document.getElementById("menu");
const overlay = document.getElementById("overlay");

const listPage = document.getElementById("listPage");
const registerPage = document.getElementById("registerPage");

const showList = document.getElementById("showList");
const showRegister = document.getElementById("showRegister");

const saveSong = document.getElementById("saveSong");

const saveContinue = document.getElementById("saveContinue");

const cancelRegister = document.getElementById("cancelRegister");

const detailPage = document.getElementById("detailPage");

const backButton = document.getElementById("backButton");

const myPage = document.getElementById("myPage");
const showMyPage = document.getElementById("showMyPage");
const songCount = document.getElementById("songCount");
const maxDam = document.getElementById("maxDam");
const avgDam = document.getElementById("avgDam");
const maxJoy = document.getElementById("maxJoy");
const avgJoy = document.getElementById("avgJoy");
const myPageBack = document.getElementById("myPageBack");

showMyPage.addEventListener("click",()=>{


    listPage.classList.add("hidden");

    registerPage.classList.add("hidden");

    detailPage.classList.add("hidden");


    myPage.classList.remove("hidden");


    menu.classList.add("hidden");

    overlay.classList.add("hidden");


    updateMyPage();


});

const detailTitle = document.getElementById("detailTitle");
const detailArtist = document.getElementById("detailArtist");
const detailKey = document.getElementById("detailKey");
const detailDam = document.getElementById("detailDam");
const detailJoy = document.getElementById("detailJoy");
const editSong = document.getElementById("editSong");
const deleteSong = document.getElementById("deleteSong");

const titleInput = document.getElementById("title");
const artistInput = document.getElementById("artist");
const keyInput = document.getElementById("key");
const damInput = document.getElementById("dam");
const joyInput = document.getElementById("joy");

const registerTitle = document.getElementById("registerTitle");

const titleSearch = document.getElementById("titleSearch");

const artistSearch = document.getElementById("artistSearch");

const sortSelect = document.getElementById("sortSelect");

const filterSelect = document.getElementById("filterSelect");

const favoriteButton = document.getElementById("favoriteButton");

const exportData = document.getElementById("exportData");

const importData = document.getElementById("importData");
const dataPage = document.getElementById("dataPage");

const showData = document.getElementById("showData");

const dataBack = document.getElementById("dataBack");

// ===== バックアップ画面表示 =====
showData.addEventListener("click",()=>{

    listPage.classList.add("hidden");
    myPage.classList.add("hidden");
    registerPage.classList.add("hidden");
    detailPage.classList.add("hidden");

    dataPage.classList.remove("hidden");

    menu.classList.add("hidden");
    overlay.classList.add("hidden");

});

// ===== バックアップ画面から戻る =====
dataBack.addEventListener("click",()=>{

    dataPage.classList.add("hidden");

    listPage.classList.remove("hidden");

});

const importButton = document.getElementById("importButton");
titleSearch.addEventListener("input", renderSongList);

artistSearch.addEventListener("input", renderSongList);

filterSelect.addEventListener("change", () => {

    filterMode = filterSelect.value;

    renderSongList();

});

saveSong.addEventListener("click", saveAndBack);

saveContinue.addEventListener("click", saveAndContinue);

cancelRegister.addEventListener("click", cancelRegisterPage);

let songs = [];
let currentDetailIndex = -1;
let editIndex = -1;

let sortMode = "register";
let filterMode = "all";

loadSongs();
renderSongList();

console.log(menuButton);
console.log(menu);
console.log(overlay);
console.log(showList);
console.log(showRegister);

// ===== メニュー開閉 =====
menuButton.addEventListener("click", () => {

    menu.classList.toggle("hidden");
    overlay.classList.toggle("hidden");

});

overlay.addEventListener("click", () => {

    menu.classList.add("hidden");
    overlay.classList.add("hidden");

});

// ===== 一覧画面を表示 =====
showList.addEventListener("click", () => {

    listPage.classList.remove("hidden");
    myPage.classList.add("hidden");
    registerPage.classList.add("hidden");
    detailPage.classList.add("hidden");
    dataPage.classList.add("hidden");

    menu.classList.add("hidden");
    overlay.classList.add("hidden");

});

// ===== マイページから一覧へ戻る =====

myPageBack.addEventListener("click", () => {

    myPage.classList.add("hidden");

    registerPage.classList.add("hidden");

    detailPage.classList.add("hidden");

    listPage.classList.remove("hidden");

    dataPage.classList.add("hidden");

});

// ===== 登録画面を表示 =====

backButton.addEventListener("click", () => {

    detailPage.classList.add("hidden");
    registerPage.classList.add("hidden");
    listPage.classList.remove("hidden");
    dataPage.classList.add("hidden");

});

function createSongData(){

    const title = document.getElementById("title").value.trim();
    const artist = document.getElementById("artist").value.trim();
    const key = document.getElementById("key").value;
    const dam = document.getElementById("dam").value.trim();
    const joy = document.getElementById("joy").value.trim();

    if(title === "" || artist === ""){
        alert("曲名と歌手は必須です。");
        return null;
    }

    return{

        id: editIndex === -1 ? Date.now() : songs[editIndex].id,

        title: title,
        artist: artist,
        key: key,

        dam: dam === "" ? "-" : dam,
        joy: joy === "" ? "-" : joy,

        favorite:
        editIndex === -1
        ? false
        : songs[editIndex].favorite

    };

}

function clearForm(){

    document.getElementById("title").value = "";
    document.getElementById("artist").value = "";
    document.getElementById("key").value = "±0";
    document.getElementById("dam").value = "";
    document.getElementById("joy").value = "";

}

function saveSongs(){

    localStorage.setItem("songs",JSON.stringify(songs));

}

function loadSongs(){

    const data=localStorage.getItem("songs");

    if(data){

        songs=JSON.parse(data);

    }

}

songs.forEach(song=>{

    if(song.id===undefined){

        song.id=Date.now()+Math.random();

    }

});

saveSongs();

function renderSongList(){

    const songList=document.getElementById("songList");

    songList.innerHTML="";
    let displaySongs = [...songs];
    if(sortMode === "title"){

        displaySongs.sort((a,b)=>
            a.title.localeCompare(b.title,"ja")
        );

    }

    else if(sortMode === "artist"){

        displaySongs.sort((a,b)=>
            a.artist.localeCompare(b.artist,"ja")
        );

    }

    else if(sortMode === "dam"){

        displaySongs.sort((a,b)=>{

            const damA =
            a.dam === "-" ? -1 : Number(a.dam);

            const damB =
            b.dam === "-" ? -1 : Number(b.dam);

            return damB - damA;

        });

    }

    else if(sortMode === "joy"){

        displaySongs.sort((a,b)=>{

            const joyA =
            a.joy === "-" ? -1 : Number(a.joy);

            const joyB =
            b.joy === "-" ? -1 : Number(b.joy);

            return joyB - joyA;

        });

    }

    const titleKeyword = titleSearch.value.toLowerCase();
    const artistKeyword = artistSearch.value.toLowerCase();

    displaySongs.forEach((song)=>{

        const title =
            song.title.toLowerCase();

        const artist =
            song.artist.toLowerCase();

                

        if(filterMode === "favorite"){

            if(!song.favorite){

                return;

            }

        }


        if(filterMode === "dam90"){

            if(song.dam === "-" || Number(song.dam) < 90){

                return;

            }
        }

        if(filterMode === "joy90"){

            if(song.joy === "-" || Number(song.joy) < 90){

                return;

            }

        }

        if(
            !title.includes(titleKeyword)
        ){
            return;
        }

        if(
            !artist.includes(artistKeyword)
        ){
            return;
        }

        const div=document.createElement("div");

        div.className="song";

        div.innerHTML=`
            <div class="song-row">
                <div>
                    <strong>
                    ${song.favorite ? "★ " : ""}
                    ${song.title}</strong><br>
                    ${song.artist}
                </div>

                <div class="arrow">＞</div>

            </div>
        `;

        div.addEventListener("click", () => {

             const index = songs.findIndex(

                s=>s.id===song.id

            );

            showDetail(index);

        });

        songList.appendChild(div);

    });

}

function showDetail(index){

    currentDetailIndex = index;

    const song = songs[index];

    detailTitle.textContent = song.title;
    detailArtist.textContent = song.artist;
    detailKey.textContent = song.key;

    detailDam.textContent =
        song.dam === "-" ? "-点" : song.dam + "点";

    detailJoy.textContent =
        song.joy === "-" ? "-点" : song.joy + "点";

    updateFavoriteButton();

    listPage.classList.add("hidden");
    registerPage.classList.add("hidden");
    detailPage.classList.remove("hidden");

}

function startEdit(){

    const song = songs[currentDetailIndex];

    editIndex = currentDetailIndex;

    document.getElementById("title").value = song.title;
    document.getElementById("artist").value = song.artist;
    document.getElementById("key").value = song.key;

    document.getElementById("dam").value =
        song.dam === "-" ? "" : song.dam;

    document.getElementById("joy").value =
        song.joy === "-" ? "" : song.joy;

    setEditMode();

    detailPage.classList.add("hidden");
    registerPage.classList.remove("hidden");

}

showRegister.addEventListener("click", () => {

    setRegisterMode();

    clearForm();

    registerPage.classList.remove("hidden");
    listPage.classList.add("hidden");
    detailPage.classList.add("hidden");
    myPage.classList.add("hidden");
    dataPage.classList.add("hidden");

    menu.classList.add("hidden");
    overlay.classList.add("hidden");

});

function saveAndBack(){

    const song = createSongData();

    if(song === null) return;

    if(editIndex === -1){

        songs.push(song);

    }else{

        songs[editIndex] = song;

    }

    saveSongs();

    renderSongList();

    updateMyPage();

    clearForm();

    setRegisterMode();

    registerPage.classList.add("hidden");
    detailPage.classList.add("hidden");
    listPage.classList.remove("hidden");

}

function saveAndContinue(){

    const song = createSongData();

    if(song === null) return;

    if(editIndex === -1){

        songs.push(song);

    }else{

        songs[editIndex] = song;

    }

    saveSongs();

    renderSongList();

    updateMyPage();

    clearForm();

    setRegisterMode();

    document.getElementById("title").focus();

}

function cancelRegisterPage(){

    clearForm();

    setRegisterMode();

    registerPage.classList.add("hidden");
    detailPage.classList.add("hidden");
    listPage.classList.remove("hidden");

}

editSong.addEventListener("click", startEdit);
deleteSong.addEventListener("click", deleteCurrentSong);

function setRegisterMode(){

    editIndex = -1;

    registerTitle.textContent = "曲を登録";

    saveSong.textContent = "保存";

    saveContinue.style.display = "block";

}

function setEditMode(){

    registerTitle.textContent = "曲を編集";

    saveSong.textContent = "更新";

    saveContinue.style.display = "none";

}

function deleteCurrentSong(){

    const result = confirm(

    `「${songs[currentDetailIndex].title}」を削除しますか？`

    );

    if(!result){
        return;
    }

    songs.splice(currentDetailIndex,1);

    currentDetailIndex = -1;

    saveSongs();

    renderSongList();

    updateMyPage();

    detailPage.classList.add("hidden");
    listPage.classList.remove("hidden");

}

sortSelect.addEventListener("change", () => {

    sortMode = sortSelect.value;

    renderSongList();

});

favoriteButton.addEventListener(
"click",
toggleFavorite
);


function toggleFavorite(){

    if(currentDetailIndex === -1){
        return;
    }


    const song = songs[currentDetailIndex];


    song.favorite =
    !song.favorite;


    saveSongs();


    updateFavoriteButton();

    renderSongList();

    updateMyPage();

}


function updateFavoriteButton(){

    const song = songs[currentDetailIndex];

    if(song.favorite){

        favoriteButton.textContent="★ お気に入り解除";

    }else{

        favoriteButton.textContent="☆ お気に入り";

    }

}

function updateMyPage(){


    songCount.textContent =
    songs.length + "曲";


    let damScores =
    songs
    .filter(song=>song.dam!=="-")
    .map(song=>Number(song.dam));


    let joyScores =
    songs
    .filter(song=>song.joy!=="-")
    .map(song=>Number(song.joy));



    if(damScores.length>0){

        maxDam.textContent =
        Math.max(...damScores)+"点";


        avgDam.textContent =
        (
            damScores.reduce((a,b)=>a+b,0)
            /
            damScores.length
        ).toFixed(2)+"点";

    }
    else{

        maxDam.textContent="-";

        avgDam.textContent="-";

    }



    if(joyScores.length>0){

        maxJoy.textContent =
        Math.max(...joyScores)+"点";


        avgJoy.textContent =
        (
            joyScores.reduce((a,b)=>a+b,0)
            /
            joyScores.length
        ).toFixed(3)+"点";

    }
    else{

        maxJoy.textContent="-";

        avgJoy.textContent="-";

    }

}

// =========================
// バックアップ保存
// =========================

exportData.addEventListener("click",()=>{


    const data = JSON.stringify(
        songs,
        null,
        2
    );


    const blob = new Blob(
        [data],
        {
            type:"application/json"
        }
    );


    const url = URL.createObjectURL(blob);


    const a = document.createElement("a");

    a.href = url;

    a.download = "karaoke_backup.json";


    a.click();


    URL.revokeObjectURL(url);


});



// =========================
// バックアップ復元
// =========================

importButton.addEventListener("click",()=>{

    const file =
    importData.files[0];

    if(!file){

        alert("バックアップファイルを選択してください");

        return;

    }

    const reader = new FileReader();

    reader.onload = function(e){

        try{

            const data =
            JSON.parse(e.target.result);

            if(!Array.isArray(data)){

                throw new Error();

            }

            songs = data;

            saveSongs();

            renderSongList();

            updateMyPage();

            alert("復元しました");

        }catch{

            alert("正しいバックアップファイルではありません");

        }

    };

    reader.readAsText(file);

});