var sdk = null;
var player = null;
var MyGameInstance = null;
var payments = null;
var _platform;
var lang;
var mode;
var initBool=null;
var storage2 = localStorage.getItem('user');
var storage = null;
var saveData = null;
var premm;
var deviceWH;
var magaz = null;
var gameShop = null;
var userNamee;
var avatarUrl;
var stopGame=true;
var gameLoaded=false;
var adIsShowing = false;
const autorized = () => {
  initPlayer();
};


function initSDK() {
          PkbSDK
              .init()
              .then(pkbSDK => {
                  sdk = pkbSDK;
                  initBool = true;
                  initPlayer();
                  initPayments();
      }).catch(err => {
        initPlayer();
        initPayments();
        initBool = false;
      });
  }


  function resumeGame(){
    if(MyGameInstance==null){
      if(stopGame){
        setTimeout(resumeGame,50);
      }
      return;
    }
    if(stopGame){
    MyGameInstance.SendMessage('YandexSDK','OnSnd');
    stopGame=false;
    }
  }

  function pauseGame(){
    if(MyGameInstance==null){
      if(!stopGame){
        setTimeout(pauseGame,50);
      }
      return;
    }
    if(!stopGame){
      MyGameInstance.SendMessage('YandexSDK','OffSnd');
      stopGame=true;
    }
  }

  function GameReady(){
    if(sdk==null || MyGameInstance==null){
      setTimeout(GameReady,50);
      return;
    }
    if(loading0==0){
      loading0=1;
      loadingBar.style.display = "none";
      sdk.gameStarted();
    }
  }

  function initPlayer() {
    console.log("GET PLAYER");
    if(sdk!=null){
      player = sdk.player;
      console.log("PlayerInit+");
        LoaderSaveData();
        LoadName().then(res => {
          userNamee = res;
          SetName();
        }).catch(err => {
          console.log(err);
        });
        LoadAvatar().then(res => {
          avatarUrl = res;
          SetAvatar();
        }).catch(err => {
          console.log(err);
        });
      
    }
    else{
      console.log("PlayerInit-");
      LoaderSaveData();
    }
  }
  function SetAvatar(){
    if(MyGameInstance==null){
      setTimeout(SetAvatar,50);
      return;
    }
    MyGameInstance.SendMessage('YandexSDK','SetUserPhoto',avatarUrl);
  }
  function SetName(){
    if(MyGameInstance==null){
      setTimeout(SetName,50);
      return;
    }
    MyGameInstance.SendMessage('YandexSDK','SetName',userNamee);
  }
  async function LoadAvatar(){
    if(player!=null){
      var avataUser = await player.avatar;
      return avataUser;
    }
  }
  async function LoadName(){
    if(player!=null){
      var nameUser = await player.name;
      return nameUser;
    }
  }
  async function GetModePlayer() {
    if(player!=null){
      mode = await player.isAuthorized;
      return mode;
    }
    else{
      var errorito = 'err';
      return errorito;
    } 
  }

  function Auth() {
    GetModePlayer().then(result => {
      console.log('Current Player mode is:'+ result);
      if (result === false) {
        if(sdk!=null){
          sdk.auth.openAuthDialog().then(() => {
            MyGameInstance.SendMessage('YandexSDK','LoginBool');
            console.log("Auth+");
            initPlayer().catch(err => {
            });
          }).catch(() => {
            MyGameInstance.SendMessage('YandexSDK','LoginBoolFalse');
          });
        }
    }
    else if (result === 'err') {
      MyGameInstance.SendMessage('YandexSDK','LoginBoolErr');
      console.log("Auth-");
    }
    else {
      MyGameInstance.SendMessage('YandexSDK','LoginBool');
      console.log("Auth+");
    }
    }).catch(err => {
      console.log(err);
    });
  }

  async function GetPlatform() {
    if (/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)) {
        _platform = "mobile";
      }
      else{
        _platform = "desktop";
      } 
      return _platform;
  }

  function CheckPlatform() {
    GetUnityPlatform();
  }
  function GetUnityPlatform() {
    if(MyGameInstance==null){
      setTimeout(GetUnityPlatform,50);
      return;
    }
    GetPlatform().then(result => {
      console.log('Current platform is: '+ result);
      MyGameInstance.SendMessage('YandexSDK','Platform', result);
    }).catch(err => {
      console.log(err);
    });
  }

  function CheckAuth() {
    AuthInstanceWait();
  }
  function AuthInstanceWait() {
    if(MyGameInstance==null || sdk==null || player == null){
      setTimeout(AuthInstanceWait,50);
      return;
    }
    GetModePlayer().then(result => {
      console.log('Current Player mode is:'+ result);
      if (result === false) {
        MyGameInstance.SendMessage('YandexSDK','LoginBoolFalse');
        console.log("Auth-");
        sdk.once('userAuthorized', autorized);
      }
      else if (result === 'err') {
        MyGameInstance.SendMessage('YandexSDK','LoginBoolErr');
        console.log("Auth-");
      }
      else{
        MyGameInstance.SendMessage('YandexSDK','LoginBool');
        console.log("Auth+");
      }
    }).catch(err => {
      console.log(err);
    });
  }

  function initPayments() {
    if(sdk!=null){
      sdk.store.getProducts().then(_payments => {
        console.log("Pay+");
        payments = _payments;
        magaz = true;
        GetUnityPay();
        LoadPrices();
      }).catch(err => {
        console.log("Pay-");
        magaz = false;
        console.log(err);
      });
    }
    else {
      magaz = false;
      console.log("Pay-");
    }
  }

  function LoadPrices(){
      GetUnityShopItems();
  }

  function GetUnityShopItems() {
    if(MyGameInstance==null){
      setTimeout(GetUnityShopItems,50);
      return;
    }
    MyGameInstance.SendMessage('YandexSDK','NumZero');
    const arr3 = new Array(8);
    for (let i = 0; i < payments.length; i++) {
      if(payments[i].id == "startnabor"){
        arr3[0]=payments[i].formattedPrice;
      }
      if(payments[i].id == "noads"){
        arr3[1]=payments[i].formattedPrice;
      }
      if(payments[i].id == "gold200"){
        arr3[2]=payments[i].formattedPrice;
      }
      if(payments[i].id == "gold500"){
        arr3[3]=payments[i].formattedPrice;
      }
      if(payments[i].id == "gold1000"){
        arr3[4]=payments[i].formattedPrice;
      }
      if(payments[i].id == "gold2000"){
        arr3[5]=payments[i].formattedPrice;
      }
      if(payments[i].id == "gold5000"){
        arr3[6]=payments[i].formattedPrice;
      }
      if(payments[i].id == "gold10000"){
        arr3[7]=payments[i].formattedPrice;
      }
    }
    for (let i = 0; i < arr3.length; i++) {
      MyGameInstance.SendMessage('YandexSDK','SetPriceTxt', arr3[i]);
    }    
  }

  function CheckPay() {
    GetUnityPay();
  }
  function GetUnityPay() {
    if(MyGameInstance==null){
      setTimeout(GetUnityPay,50);
      return;
    }
    if(magaz){
      MyGameInstance.SendMessage('InApp','PaymentsEnabled');
    }
    else{
      MyGameInstance.SendMessage('InApp','PaymentsDisabled');
    }
  }


  function Save(data) {
    var dataString = decodeURI(data);
    var myobj = JSON.parse(dataString);
    const myJSON = JSON.stringify(myobj);
    localStorage.setItem('user', myJSON);
    if(initBool && gameLoaded){
      sdk.storage.set('progress',myobj);
      SaveCheck().then(result => {
        if (result.success) {
           console.log('Прогресс сохранён');
         } else {
          console.log('Не удалось сохранить прогресс в облако:', result.reason);
          console.log('Прогресс сохранён локально');
        }
      }).catch(err => {
        console.log('Ошибка: ', err);
      });
    }
  }
  async function SaveCheck() {
    if(sdk!=null){
      const result = await sdk.storage.flush();
      return result;
    }
    
  }
  function GetUnity() {
    if(MyGameInstance==null){
      setTimeout(GetUnity,50);
      return;
    }
    GetStorage();
  }
  function GetStorage(){
    if(saveData==null){
      if(!initBool && sdk==null && initBool!=null){
        LoaderSaveData();
      }
      setTimeout(GetStorage,50);
      return;
    }
    Load2();
  }
  function Load2(){
    MyGameInstance.SendMessage('Progress','LoadGame',saveData);
  }
  async function GetData() {
    if(sdk!=null){
      var progr = await sdk.storage.get('progress');
      return progr;
    }
    
  }
  function LoaderSaveData(){
    if(storage2 == null){
      var xxx = JSON.stringify({"fov":60.0,"baseSave":"null","inpSave":"null","inpSaveDeskt":"null","izb":[0,4],"slo":[0,0,0],"lvz":0,"gar":[],"rezRz":[],"inb":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"fnz":0,"wny":0,"pvW":0,"boP":0,"nat":0,"savPlv":0,"mapLose":0,"koTog":false,"wnyb":false,"fpsLow":false,"autorem":false,"autorem12":false,"autoBuy":false,"rew0":false,"rew1":false,"vygoda":false,"rateGame":false,"prem":false,"startNabor":false,"noAds":false,"lose":false,"loseStory":false,"medal":[0,0,0],"win":0,"wartop":0,"dmgtop":0,"dmgg":0,"expp":0,"expplvl":0,"lvluser":0,"lbzuser":0,"lbzuser2":0,"exptop":0,"frag4top":0,"frags":0,"tankLbzEst":[0,0,0,0,0,0,0],"lbz":[0,0,0],"lbzEst":[0,0,0],"lbzNado":[0,0,0],"lbz2":[1,2,3,4,5,6,7,8,9,10,11],"lbzEst2":[0,0,0,0,0,0,0,0,0,0,0],"lbzNado2":[0,0,0,0,0,0,0,0,0,0,0],"storyNumm":0,"goldAds":0,"lvlNumb":0,"lvlStand":0,"lvlVstr":0,"lvlStory":0,"mission":0,"rejim":0,"numbGun":0,"lang":"null","sound":0,"music":0,"lvlGraph":2,"lvlGraphSh":1,"money":0,"gold":0,"exp":0,"sensKoeff":1.0,"numbSave":1,"dayNow":0,"dayLast":0,"dayPrem":0,"daySilver":0,"dayVygoda":0,"dayGift":false,"dayGift3":false,"trening":[false,false,false,false,false,false,false,false,false,false,false,false],"x2exp":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"lvlBear":[],"lvlEagle":[],"storyType":[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44],"mapRnd":[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35],"lbzRnd":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],"gun":[{"purchased":true,"probitie":85,"prochnost":600,"dmg":110.0,"kd":5.989999771118164,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":128,"prochnost":900,"dmg":115.0,"kd":4.400000095367432,"razbros":5.0,"krit":5,"frag":0},{"purchased":false,"probitie":65,"prochnost":550,"dmg":40.0,"kd":2.490000009536743,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":110,"prochnost":900,"dmg":75.0,"kd":2.200000047683716,"razbros":5.0,"krit":5,"frag":0},{"purchased":true,"probitie":150,"prochnost":700,"dmg":135.0,"kd":5.489999771118164,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":190,"prochnost":1500,"dmg":270.0,"kd":8.489999771118164,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":120,"prochnost":850,"dmg":155.0,"kd":5.489999771118164,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":170,"prochnost":650,"dmg":240.0,"kd":8.489999771118164,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":160,"prochnost":950,"dmg":240.0,"kd":9.600000381469727,"razbros":5.0,"krit":5,"frag":0},{"purchased":false,"probitie":145,"prochnost":800,"dmg":175.0,"kd":6.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":110,"prochnost":950,"dmg":700.0,"kd":23.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":170,"prochnost":1250,"dmg":250.0,"kd":8.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":180,"prochnost":1400,"dmg":300.0,"kd":9.300000190734864,"razbros":5.0,"krit":5,"frag":0},{"purchased":false,"probitie":190,"prochnost":850,"dmg":320.0,"kd":9.899999618530274,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":190,"prochnost":1300,"dmg":135.0,"kd":5.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":190,"prochnost":1300,"dmg":250.0,"kd":8.199999809265137,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":280,"prochnost":1200,"dmg":735.0,"kd":17.899999618530275,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":230,"prochnost":1700,"dmg":320.0,"kd":9.600000381469727,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":225,"prochnost":1800,"dmg":305.0,"kd":8.199999809265137,"razbros":5.0,"krit":5,"frag":0},{"purchased":false,"probitie":225,"prochnost":1700,"dmg":360.0,"kd":11.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":230,"prochnost":1700,"dmg":390.0,"kd":13.699999809265137,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":235,"prochnost":2000,"dmg":430.0,"kd":12.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":250,"prochnost":2000,"dmg":500.0,"kd":14.0,"razbros":5.0,"krit":5,"frag":0},{"purchased":false,"probitie":260,"prochnost":2100,"dmg":540.0,"kd":12.399999618530274,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":240,"prochnost":1900,"dmg":520.0,"kd":16.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":250,"prochnost":2400,"dmg":490.0,"kd":13.5,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":300,"prochnost":2200,"dmg":1100.0,"kd":24.0,"razbros":5.0,"krit":5,"frag":0},{"purchased":false,"probitie":240,"prochnost":2700,"dmg":750.0,"kd":19.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":240,"prochnost":3000,"dmg":490.0,"kd":14.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":185,"prochnost":1200,"dmg":300.0,"kd":13.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":265,"prochnost":1600,"dmg":650.0,"kd":21.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":285,"prochnost":2000,"dmg":670.0,"kd":20.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":285,"prochnost":1900,"dmg":670.0,"kd":18.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":235,"prochnost":1200,"dmg":370.0,"kd":10.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":280,"prochnost":1600,"dmg":650.0,"kd":17.5,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":230,"prochnost":1600,"dmg":310.0,"kd":8.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":240,"prochnost":2500,"dmg":590.0,"kd":17.5,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":150,"prochnost":1100,"dmg":200.0,"kd":8.600000381469727,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":190,"prochnost":1400,"dmg":220.0,"kd":8.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":220,"prochnost":1600,"dmg":300.0,"kd":9.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":235,"prochnost":1500,"dmg":470.0,"kd":12.100000381469727,"razbros":0.0,"krit":0,"frag":0},{"purchased":true,"probitie":100,"prochnost":600,"dmg":650.0,"kd":25.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":140,"prochnost":1000,"dmg":700.0,"kd":22.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":190,"prochnost":1200,"dmg":700.0,"kd":21.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":235,"prochnost":1400,"dmg":900.0,"kd":25.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":250,"prochnost":1500,"dmg":950.0,"kd":22.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":260,"prochnost":1600,"dmg":1150.0,"kd":23.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":160,"prochnost":900,"dmg":500.0,"kd":16.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":170,"prochnost":1400,"dmg":250.0,"kd":10.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":240,"prochnost":1500,"dmg":430.0,"kd":11.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":235,"prochnost":1700,"dmg":260.0,"kd":9.5,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":250,"prochnost":2100,"dmg":750.0,"kd":19.0,"razbros":5.0,"krit":5,"frag":0},{"purchased":false,"probitie":245,"prochnost":3300,"dmg":100.0,"kd":6.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":250,"prochnost":2800,"dmg":700.0,"kd":19.799999237060548,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":180,"prochnost":1200,"dmg":340.0,"kd":21.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":240,"prochnost":1200,"dmg":380.0,"kd":35.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":280,"prochnost":1800,"dmg":700.0,"kd":35.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":230,"prochnost":1850,"dmg":370.0,"kd":27.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":250,"prochnost":2200,"dmg":410.0,"kd":26.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":240,"prochnost":2000,"dmg":420.0,"kd":11.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":290,"prochnost":2000,"dmg":750.0,"kd":15.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":160,"prochnost":850,"dmg":170.0,"kd":11.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":170,"prochnost":1200,"dmg":220.0,"kd":12.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":220,"prochnost":1700,"dmg":280.0,"kd":13.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":240,"prochnost":2100,"dmg":560.0,"kd":16.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":250,"prochnost":3100,"dmg":660.0,"kd":17.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":300,"prochnost":2000,"dmg":1550.0,"kd":33.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":270,"prochnost":2000,"dmg":540.0,"kd":43.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":170,"prochnost":850,"dmg":215.0,"kd":25.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":215,"prochnost":1300,"dmg":225.0,"kd":7.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":275,"prochnost":1900,"dmg":580.0,"kd":14.0,"razbros":5.0,"krit":5,"frag":0},{"purchased":false,"probitie":250,"prochnost":1900,"dmg":340.0,"kd":7.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":250,"prochnost":1600,"dmg":1200.0,"kd":31.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":270,"prochnost":1800,"dmg":1250.0,"kd":25.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":260,"prochnost":2300,"dmg":430.0,"kd":11.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":260,"prochnost":2600,"dmg":550.0,"kd":12.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":240,"prochnost":1700,"dmg":380.0,"kd":10.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":250,"prochnost":3000,"dmg":730.0,"kd":18.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":130,"prochnost":700,"dmg":125.0,"kd":5.0,"razbros":5.0,"krit":5,"frag":0},{"purchased":false,"probitie":140,"prochnost":700,"dmg":190.0,"kd":6.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":160,"prochnost":650,"dmg":230.0,"kd":8.600000381469727,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":260,"prochnost":1800,"dmg":390.0,"kd":71.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":100,"prochnost":600,"dmg":450.0,"kd":17.600000381469728,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":190,"prochnost":1050,"dmg":390.0,"kd":8.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":170,"prochnost":850,"dmg":650.0,"kd":18.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":220,"prochnost":1500,"dmg":390.0,"kd":13.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":230,"prochnost":1600,"dmg":390.0,"kd":13.600000381469727,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":230,"prochnost":1750,"dmg":390.0,"kd":13.199999809265137,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":235,"prochnost":2000,"dmg":440.0,"kd":12.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":250,"prochnost":1900,"dmg":345.0,"kd":7.199999809265137,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":250,"prochnost":1900,"dmg":430.0,"kd":11.399999618530274,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":250,"prochnost":2200,"dmg":440.0,"kd":12.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":270,"prochnost":1900,"dmg":485.0,"kd":9.5,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":260,"prochnost":2000,"dmg":400.0,"kd":9.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":290,"prochnost":1950,"dmg":630.0,"kd":16.600000381469728,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":160,"prochnost":800,"dmg":145.0,"kd":4.400000095367432,"razbros":5.0,"krit":5,"frag":0},{"purchased":false,"probitie":240,"prochnost":2000,"dmg":440.0,"kd":14.800000190734864,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":270,"prochnost":1800,"dmg":740.0,"kd":17.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":270,"prochnost":3400,"dmg":500.0,"kd":13.600000381469727,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":250,"prochnost":3100,"dmg":490.0,"kd":13.199999809265137,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":130,"prochnost":850,"dmg":220.0,"kd":10.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":180,"prochnost":1150,"dmg":240.0,"kd":7.5,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":220,"prochnost":1450,"dmg":260.0,"kd":7.400000095367432,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":225,"prochnost":1500,"dmg":320.0,"kd":12.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":true,"probitie":100,"prochnost":600,"dmg":260.0,"kd":12.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":150,"prochnost":800,"dmg":140.0,"kd":5.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":130,"prochnost":1200,"dmg":150.0,"kd":6.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":180,"prochnost":1150,"dmg":230.0,"kd":8.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":195,"prochnost":1200,"dmg":320.0,"kd":7.5,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":230,"prochnost":1400,"dmg":650.0,"kd":20.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":250,"prochnost":1900,"dmg":390.0,"kd":7.800000190734863,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":240,"prochnost":1600,"dmg":450.0,"kd":40.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":true,"probitie":90,"prochnost":700,"dmg":230.0,"kd":11.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":140,"prochnost":850,"dmg":240.0,"kd":8.5,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":130,"prochnost":1250,"dmg":140.0,"kd":6.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":180,"prochnost":1850,"dmg":250.0,"kd":9.0,"razbros":5.0,"krit":5,"frag":0},{"purchased":false,"probitie":180,"prochnost":1200,"dmg":230.0,"kd":10.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":240,"prochnost":1650,"dmg":380.0,"kd":38.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":255,"prochnost":2000,"dmg":540.0,"kd":15.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":true,"probitie":135,"prochnost":700,"dmg":150.0,"kd":11.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":150,"prochnost":800,"dmg":210.0,"kd":9.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":160,"prochnost":1150,"dmg":310.0,"kd":11.399999618530274,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":220,"prochnost":1550,"dmg":350.0,"kd":11.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":235,"prochnost":1650,"dmg":385.0,"kd":11.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":245,"prochnost":2400,"dmg":415.0,"kd":11.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":120,"prochnost":600,"dmg":90.0,"kd":5.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":220,"prochnost":1400,"dmg":250.0,"kd":9.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":250,"prochnost":1700,"dmg":420.0,"kd":11.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":100,"prochnost":600,"dmg":60.0,"kd":4.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":130,"prochnost":850,"dmg":140.0,"kd":5.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":190,"prochnost":1300,"dmg":130.0,"kd":4.0,"razbros":5.0,"krit":5,"frag":0},{"purchased":false,"probitie":210,"prochnost":1400,"dmg":230.0,"kd":8.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":200,"prochnost":1450,"dmg":390.0,"kd":12.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":240,"prochnost":1700,"dmg":415.0,"kd":12.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":115,"prochnost":600,"dmg":90.0,"kd":5.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":110,"prochnost":600,"dmg":100.0,"kd":5.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":true,"probitie":110,"prochnost":600,"dmg":105.0,"kd":5.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":130,"prochnost":800,"dmg":230.0,"kd":10.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":180,"prochnost":1250,"dmg":300.0,"kd":12.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":230,"prochnost":1350,"dmg":410.0,"kd":11.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":235,"prochnost":1600,"dmg":390.0,"kd":10.800000190734864,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":240,"prochnost":2250,"dmg":445.0,"kd":10.600000381469727,"razbros":0.0,"krit":0,"frag":0},{"purchased":true,"probitie":90,"prochnost":600,"dmg":70.0,"kd":4.400000095367432,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":115,"prochnost":850,"dmg":400.0,"kd":15.600000381469727,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":175,"prochnost":1200,"dmg":230.0,"kd":8.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":225,"prochnost":1350,"dmg":260.0,"kd":6.800000190734863,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":230,"prochnost":1500,"dmg":260.0,"kd":7.400000095367432,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":245,"prochnost":2300,"dmg":390.0,"kd":10.199999809265137,"razbros":0.0,"krit":0,"frag":0},{"purchased":true,"probitie":90,"prochnost":600,"dmg":100.0,"kd":4.599999904632568,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":130,"prochnost":800,"dmg":370.0,"kd":9.800000190734864,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":175,"prochnost":1350,"dmg":340.0,"kd":29.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":210,"prochnost":1400,"dmg":380.0,"kd":7.599999904632568,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":230,"prochnost":1700,"dmg":420.0,"kd":11.600000381469727,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":250,"prochnost":2450,"dmg":430.0,"kd":30.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":true,"probitie":90,"prochnost":600,"dmg":75.0,"kd":4.599999904632568,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":125,"prochnost":850,"dmg":110.0,"kd":5.599999904632568,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":180,"prochnost":1300,"dmg":320.0,"kd":12.399999618530274,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":230,"prochnost":1400,"dmg":390.0,"kd":7.400000095367432,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":230,"prochnost":1500,"dmg":300.0,"kd":7.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":245,"prochnost":2500,"dmg":410.0,"kd":12.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":true,"probitie":95,"prochnost":600,"dmg":120.0,"kd":12.399999618530274,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":130,"prochnost":850,"dmg":230.0,"kd":9.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":175,"prochnost":1300,"dmg":290.0,"kd":12.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":210,"prochnost":1500,"dmg":230.0,"kd":24.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":235,"prochnost":1650,"dmg":530.0,"kd":14.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":245,"prochnost":2550,"dmg":730.0,"kd":17.799999237060548,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":250,"prochnost":4950,"dmg":1350.0,"kd":40.0,"razbros":5.0,"krit":5,"frag":0},{"purchased":false,"probitie":250,"prochnost":4950,"dmg":1200.0,"kd":37.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":185,"prochnost":1400,"dmg":410.0,"kd":12.0,"razbros":5.0,"krit":5,"frag":0},{"purchased":false,"probitie":110,"prochnost":550,"dmg":85.0,"kd":5.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":160,"prochnost":900,"dmg":390.0,"kd":12.800000190734864,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":110,"prochnost":600,"dmg":100.0,"kd":6.199999809265137,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":227,"prochnost":1750,"dmg":320.0,"kd":8.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":240,"prochnost":1800,"dmg":470.0,"kd":15.600000381469727,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":170,"prochnost":1300,"dmg":320.0,"kd":24.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":240,"prochnost":1450,"dmg":390.0,"kd":10.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":276,"prochnost":1800,"dmg":750.0,"kd":21.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":110,"prochnost":550,"dmg":90.0,"kd":2.700000047683716,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":257,"prochnost":2300,"dmg":400.0,"kd":27.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":90,"prochnost":600,"dmg":70.0,"kd":4.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":278,"prochnost":2500,"dmg":800.0,"kd":45.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":160,"prochnost":1000,"dmg":140.0,"kd":2.9000000953674318,"razbros":5.0,"krit":5,"frag":0},{"purchased":false,"probitie":140,"prochnost":1000,"dmg":125.0,"kd":3.5,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":290,"prochnost":2800,"dmg":920.0,"kd":23.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":250,"prochnost":2500,"dmg":480.0,"kd":12.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":260,"prochnost":1750,"dmg":390.0,"kd":11.600000381469727,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":275,"prochnost":2400,"dmg":415.0,"kd":9.399999618530274,"razbros":5.0,"krit":5,"frag":0},{"purchased":false,"probitie":260,"prochnost":2250,"dmg":430.0,"kd":9.399999618530274,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":290,"prochnost":1950,"dmg":1100.0,"kd":23.600000381469728,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":260,"prochnost":1700,"dmg":410.0,"kd":9.600000381469727,"razbros":5.0,"krit":5,"frag":0},{"purchased":false,"probitie":250,"prochnost":1600,"dmg":490.0,"kd":13.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":280,"prochnost":1750,"dmg":640.0,"kd":15.199999809265137,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":300,"prochnost":2100,"dmg":700.0,"kd":15.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":90,"prochnost":550,"dmg":40.0,"kd":5.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":250,"prochnost":1650,"dmg":800.0,"kd":21.200000762939454,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":240,"prochnost":1650,"dmg":380.0,"kd":26.399999618530275,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":250,"prochnost":1700,"dmg":380.0,"kd":37.20000076293945,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":60,"prochnost":550,"dmg":40.0,"kd":2.799999952316284,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":230,"prochnost":1800,"dmg":320.0,"kd":8.199999809265137,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":210,"prochnost":1700,"dmg":300.0,"kd":8.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":280,"prochnost":1500,"dmg":820.0,"kd":45.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":115,"prochnost":800,"dmg":110.0,"kd":5.0,"razbros":5.0,"krit":5,"frag":0},{"purchased":false,"probitie":80,"prochnost":600,"dmg":45.0,"kd":2.700000047683716,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":185,"prochnost":1550,"dmg":120.0,"kd":4.0,"razbros":5.0,"krit":5,"frag":0},{"purchased":false,"probitie":125,"prochnost":800,"dmg":155.0,"kd":5.800000190734863,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":160,"prochnost":1050,"dmg":650.0,"kd":17.600000381469728,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":170,"prochnost":1200,"dmg":200.0,"kd":7.800000190734863,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":225,"prochnost":1700,"dmg":310.0,"kd":9.399999618530274,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":185,"prochnost":1400,"dmg":250.0,"kd":8.199999809265137,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":235,"prochnost":1700,"dmg":390.0,"kd":13.600000381469727,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":250,"prochnost":2000,"dmg":490.0,"kd":13.800000190734864,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":240,"prochnost":2100,"dmg":425.0,"kd":11.800000190734864,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":140,"prochnost":800,"dmg":135.0,"kd":6.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":190,"prochnost":900,"dmg":135.0,"kd":6.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":225,"prochnost":1050,"dmg":135.0,"kd":6.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":240,"prochnost":1200,"dmg":135.0,"kd":6.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":235,"prochnost":1350,"dmg":470.0,"kd":12.600000381469727,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":250,"prochnost":1300,"dmg":145.0,"kd":3.5999999046325685,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":250,"prochnost":1600,"dmg":310.0,"kd":31.600000381469728,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":130,"prochnost":850,"dmg":140.0,"kd":5.800000190734863,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":240,"prochnost":1600,"dmg":215.0,"kd":7.599999904632568,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":250,"prochnost":2200,"dmg":400.0,"kd":9.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":245,"prochnost":1450,"dmg":390.0,"kd":10.800000190734864,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":235,"prochnost":1550,"dmg":340.0,"kd":11.600000381469727,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":240,"prochnost":2100,"dmg":340.0,"kd":32.20000076293945,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":250,"prochnost":2200,"dmg":425.0,"kd":11.199999809265137,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":260,"prochnost":2400,"dmg":440.0,"kd":12.199999809265137,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":225,"prochnost":1500,"dmg":320.0,"kd":12.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":260,"prochnost":1550,"dmg":850.0,"kd":22.600000381469728,"razbros":5.0,"krit":5,"frag":0},{"purchased":false,"probitie":260,"prochnost":2000,"dmg":400.0,"kd":9.800000190734864,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":250,"prochnost":1950,"dmg":330.0,"kd":8.399999618530274,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":85,"prochnost":700,"dmg":80.0,"kd":5.199999809265137,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":300,"prochnost":3100,"dmg":1550.0,"kd":32.0,"razbros":0.0,"krit":0,"frag":0},{"purchased":false,"probitie":230,"prochnost":1500,"dmg":430.0,"kd":13.0,"razbros":0.0,"krit":0,"frag":0}],"ko":[{"lvlKo":[0,0,0,0,0,0]},{"lvlKo":[0,0,0,0,0,0]},{"lvlKo":[0,0,0,0,0,0]},{"lvlKo":[0,0,0,0,0,0]},{"lvlKo":[0,0,0,0,0,0]},{"lvlKo":[0,0,0,0,0,0]},{"lvlKo":[0,0,0,0,0,0]},{"lvlKo":[0,0,0,0,0,0]},{"lvlKo":[0,0,0,0,0,0]},{"lvlKo":[0,0,0,0,0,0]},{"lvlKo":[0,0,0,0,0,0]}]});
      localStorage.setItem('user', xxx);
      storage2 = localStorage.getItem('user');
    }
    if(storage2 != null){
      storage = JSON.parse(storage2);
    }
    if(initBool){
      console.log("GET DATA");
      GetData().then(_date =>{
        if(_date  === undefined || _date  === null || _date  === ''){
          const myJSON = JSON.stringify(storage);
          saveData = myJSON;
          console.log("Load NEWUSER data sdk is EMPTY");
        }
        else{
          if(_date.numbSave!=null){
            if(_date.numbSave>=storage.numbSave){
            const myJSON = JSON.stringify(_date);
            saveData = myJSON;
            console.log("Load SDK player DATA");
            }
            if(_date.numbSave<storage.numbSave){
            const myJSON = JSON.stringify(storage);
            saveData = myJSON;
            console.log("Load LockalStorage player data. LockalStorage data is newer than SDK");
            }
          }
        }
      gameLoaded=true;
      Load();
      }).catch(err => {
      console.log(err+" Load LockalStorage empty DATA sdk is err. Cloud saves are disabled!");
      const myJSON = JSON.stringify(storage);
      saveData = myJSON;
      Load();
      });
    }
    if(initBool!=null && !initBool) {
      const myJSON = JSON.stringify(storage);
      saveData = myJSON;
      console.log("Load LockalStorage DATA SDK init = false. Cloud saves are disabled!" + myJSON);
      Load();
    }
    if(initBool==null){
      const myJSON = JSON.stringify(storage);
      saveData = myJSON;
      console.log("Load LockalStorage InitBool = false. Cloud saves are disabled!" + myJSON);
      Load();
    }
  }
  function Load() {
    GetUnity();
  }

  async function GetLangWait() {
    if(sdk!=null){
      lang = await navigator.language || navigator.languages?.[0] || 'ru';
      var langStr = lang.split('-')[0].toLowerCase();
      return langStr;
    }
  }

  function GetLang() {
    GetLangInst();
  }
  function GetLangInst() {
    if(MyGameInstance==null || sdk==null){
      setTimeout(GetLangInst,50);
      return;
    }
    GetLangWait().then(result => {
      console.log('Current lang is:'+ result);
      MyGameInstance.SendMessage('Language','SetLang', result);
    }).catch(err => {
      console.log(err);
    });
  }

  async function showFullscreenAdSafely() {
  const canShowAd = await sdk.ads.fullscreen.canShow();
  if (!canShowAd) {
    return false;
  }
  pauseGame();
  adIsShowing = true;
  await sdk.ads.fullscreen.show();
  resumeGame();
  adIsShowing = false;
  return true;
}

  function ShowFullscreenAd() {
    if(sdk!=null){
      showFullscreenAdSafely().then(result => {
      console.log('ShowFullscreen: '+ result);
      MyGameInstance.SendMessage('YandexSDK','CloseInterstitial');
      }).catch(err => {
      console.log(err);
      MyGameInstance.SendMessage('YandexSDK','CloseInterstitial');
    });
    }
  }

  function GetErrAdInst() {
    if(MyGameInstance==null){
      setTimeout(GetErrAdInst,50);
      return;
    }
    MyGameInstance.SendMessage('YandexSDK','OnSnd');
  }

  async function showRewardedAdSafely() {
  const canShowAd = await sdk.ads.rewarded.canShow();

  if (!canShowAd) {
    return false;
  }

  pauseGame();
  adIsShowing = true;
  const result = await sdk.ads.rewarded.show();
  resumeGame();
  adIsShowing = false;

  if (!result.rendered) {
    console.warn('Реклама не показана:', result.reason);
    return false;
  }

  if (result.reward) {
    return true;
  }
}

  function ShowRewardedAd(idd) {
    if(sdk!=null){
      showRewardedAdSafely().then(result => {
      console.log('Rewarded: '+ result);
      if(result){
        MyGameInstance.SendMessage('YandexSDK','AddReward', idd);
      }
      else{
        MyGameInstance.SendMessage('YandexSDK','RewardClose');
      }
    }).catch(err => {
      console.log(err);
      MyGameInstance.SendMessage('YandexSDK','RewardErr');
    });}
  }

  function BuyGold(idd) {
    if(sdk!=null){
      sdk.store.purchase({ productId: idd }).then(result => {
        if (!result.success) {
          console.log('Покупка не завершена:', result.reason);
          return;
        }
        const purchase = result.purchase;
        if(idd == "gold200"){
          addGold(200).then(() => sdk.store.consumePurchase(purchase.purchaseId));
          ym(114714763,'reachGoal','buygold200');
        }
        if(idd == "gold500"){
          addGold(500).then(() => sdk.store.consumePurchase(purchase.purchaseId));
          ym(114714763,'reachGoal','buygold500');
        }
        if(idd == "gold1000"){
          addGold(1000).then(() => sdk.store.consumePurchase(purchase.purchaseId));
          ym(114714763,'reachGoal','buygold1000');
        }
        if(idd == "gold2000"){
          addGold(2000).then(() => sdk.store.consumePurchase(purchase.purchaseId));
          ym(114714763,'reachGoal','buygold2000');
        }
        if(idd == "gold5000"){
          addGold(5000).then(() => sdk.store.consumePurchase(purchase.purchaseId));
          ym(114714763,'reachGoal','buygold5000');
        }
        if(idd == "gold10000"){
          addGold(10000).then(() => sdk.store.consumePurchase(purchase.purchaseId));
          ym(114714763,'reachGoal','buygold10000');
          console.log("Buyyy10000");
        }
    }).catch(err => {console.log(err);})
    }
  }

  function Stat(value) {
    ym(114714763,'reachGoal', value);
  }

  function addGold(value) {
    return new Promise((resolve, reject) => {
      MyGameInstance.SendMessage('InApp','Checkgold',value);
      console.log('resolve222');
      resolve();
    });
  }

  function BuyStartNabor() {
    if(sdk!=null){
      sdk.store.purchase({ productId: 'startnabor' }).then(result => {
        if (!result.success) {
          console.log('Покупка не завершена:', result.reason);
          return;
        }
        const purchase = result.purchase;        
        MyGameInstance.SendMessage('InApp','CheckStartNabor');
        ym(114714763,'reachGoal','startnabor');
      }).catch(err => {
      });
    }
  }

  function BuyNoAds() {
    if(sdk!=null){
      sdk.store.purchase({ productId: 'noads' }).then(result => {
        if (!result.success) {
          console.log('Покупка не завершена:', result.reason);
          return;
        }
        const purchase = result.purchase;            
        MyGameInstance.SendMessage('InApp','CheckNoAds');
        ym(114714763,'reachGoal','noads');
      }).catch(err => {
      });
    }
  }

  function CheckShop() {
    GetPAyInst();
  }

  function GetPAyInst() {
    if(MyGameInstance==null || sdk==null){
      setTimeout(GetPAyInst,50);
      return;
    }
    sdk.store.getPurchases().then(purchases => {
      purchases.forEach(consumePurchase);
      if (purchases.some(purchase => purchase.productId === 'startnabor')) {
        MyGameInstance.SendMessage('InApp','CheckStartNabor');
      }
      if (purchases.some(purchase => purchase.productId === 'noads')) {
        premm = true;
        MyGameInstance.SendMessage('InApp','CheckNoAds');
      }
      if (!premm) {
        MyGameInstance.SendMessage('InApp','PremIsNotPurchased');
      }
    }).catch(err => {
      MyGameInstance.SendMessage('InApp','InAppIsNotInitialized');
    });
  }

  function consumePurchase(purchase) {
    if(purchase.productId === 'gold200'){
      addGold(200).then(() => sdk.store.consumePurchase(purchase.purchaseId));
      ym(114714763,'reachGoal','buygold200');
    }
    if(purchase.productId === 'gold500'){
      addGold(500).then(() => sdk.store.consumePurchase(purchase.purchaseId));
      ym(114714763,'reachGoal','buygold500');
    }
    if(purchase.productId === 'gold1000'){
      addGold(1000).then(() => sdk.store.consumePurchase(purchase.purchaseId));
      ym(114714763,'reachGoal','buygold1000');
    }
    if(purchase.productId === 'gold2000'){
      addGold(2000).then(() => sdk.store.consumePurchase(purchase.purchaseId));
      ym(114714763,'reachGoal','buygold2000');
    }
    if(purchase.productId === 'gold5000'){
      addGold(5000).then(() => sdk.store.consumePurchase(purchase.purchaseId));
      ym(114714763,'reachGoal','buygold5000');
    }
    if(purchase.productId === 'gold10000'){
      addGold(10000).then(() => sdk.store.consumePurchase(purchase.purchaseId));
      ym(114714763,'reachGoal','buygold10000');
      console.log("consumePurchase");
    }
}

function CheckRwdLoad(){
  if(MyGameInstance==null || sdk==null){
      setTimeout(CheckRwdLoad,50);
      return;
    }
    CanShowRwd();
}

async function CanShowRwd() {
  const canShowAd = await sdk.ads.rewarded.canShow();

  if (!canShowAd) {
    return false;
  }
  MyGameInstance.SendMessage('YandexSDK','RwdIsLoaded');
}

function Resizerr() {
  LandscapeCheck();
    deviceWH = window.innerWidth/window.innerHeight;
    if (/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)) {
      if(canvas.width>=960){
        canvas.width = 960;
        canvas.height = 960/deviceWH;
      }
      if(canvas.width<960){
        canvas.width = window.innerWidth;
        canvas.height = canvas.width/deviceWH;
      }
    }
  }

  function isMobile() {
  return /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
}

function isLandscape() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  return w > h;
}

function LandscapeCheck() {
  if (isMobile() && !isLandscape()) {
    showStub();
  } else {
    removeStub();
  }
}

function showStub() {
  let stub = document.querySelector('[data-stub="true"]');
  if (!stub) {
    stub = document.createElement('div');
    stub.setAttribute('data-stub', 'true');
    stub.style.cssText = `
      position: fixed; top: 0; left: 0; right: 0; bottom: 0;
      background: #000; color: #fff; display: flex;
      flex-direction: column; align-items: center;
      justify-content: center; text-align: center;
      z-index: 9999;
    `;
    stub.innerHTML = `
      <h3>Поверните устройство</h3>
      <p>Игра доступна только в альбомной ориентации.</p>
    `;
    document.body.appendChild(stub);
  }
  pauseGame();
}

function removeStub() {
  const stub = document.querySelector('[data-stub="true"]');
  if (stub) stub.remove();
  if(!adIsShowing){
    resumeGame();
  }
}
