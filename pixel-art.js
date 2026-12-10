/* ===== pixel-art.js : sprite data + tiny pixel renderer (load BEFORE script.js) ===== */
/* Every letter is a color. '.' = transparent. Edit PAL to recolor everything. */
const PAL = {"K":"#241238","S":"#f6c8a0","s":"#e2a97f","D":"#c98a64","H":"#2b1a2e","h":"#4a3150","P":"#7c3aed","p":"#5b21b6","L":"#a78bfa","W":"#ffffff","R":"#ff2d55","r":"#b3153a","J":"#3f5bd6","j":"#2b3f9e","G":"#d7dcf2","b":"#8b3dff","C":"#f4a0a8","E":"#2a1408","A":"#7fd6ff","Y":"#ffe27a","N":"#37e0a0","n":"#1f9d6a","M":"#8b2a2a","T":"#ff9ec7","Q":"#3a7bd5","q":"#2557a7","O":"#ff9f43","V":"#8b3dff"};

/* ---- Pip: 40 x 60 pixels. Body only; the face is drawn on top (see drawPip) ---- */
const PIP_BASE = [
  "..................KKKK..................",
  "...............KKKHHHHKKK...............",
  ".............KKHHHHHHHHHHKK.............",
  "............KHhhHHHHHHhHHHHK............",
  "...........KHHHHhhHHHHHhHHHHK...........",
  "...........KHhhHHHHHHHHHHHHHK...........",
  "..........KHHHHHHHHHHHHHHHHHHK..........",
  "..........KHHHHHHHHHHHHHHHHHHK..........",
  ".........KHHHHHHHHHHHHHHHHHHHHK.........",
  ".........KHHHHHHHHHHHHHHHHHHHHK.........",
  ".........KHHHHHHHHHHHHHHHHHHHSK.........",
  ".........KHHHHHHHHHHHHHSSSSSSSK.........",
  ".........KHHHHHHHHSSSSSSSSSSHHK.........",
  "..........KHHSSSSSSSSSSSSSSSHHK.........",
  ".........KSHHSSSSSSSSSSSSSSSHHSK........",
  ".........KSHHSSSSSSSSSSSSSSSKSSK........",
  ".........KsSSSSSSSSSSSSSSSSSKSsK........",
  ".........KSSSSSSSSSSSSSSSSSSKSSK........",
  ".........KSSSSSSSSSSSSSSSSssKsSK........",
  "..........KKKSSSSSSSDSSSSSsK.KK.........",
  "............KCCSSSSSDsSSSSCCK...........",
  ".............KSSSSSSSSSSSSKK............",
  "..............KSSSSSSSSSSK..............",
  "...............KSSSSSSSSK...............",
  "...............KKssssssKKK..............",
  "............KKKLLDDDDDDLLLKKK...........",
  "..........KKLLLLLSSSSSSLLLLLLK..........",
  ".........KPPLLLLLSSSSSSLLLLLLpK.........",
  ".........KPPLLLLLLSSSSLLLLLLLpK.........",
  ".........KPPLPPPPPPSSPPPPPPpppK.........",
  ".........KPPLPPPPPWPPWPPPPPpppK.........",
  ".........KPPLPRRrPWPPWPPPPPpppK.........",
  ".........KPPLRRPrrWPPWPPPPPpppK.........",
  "........KPPPLRRPrrWPPWPPPPPppPpK........",
  "........KPPPLPRRrPWPPWPPPPPppPpK........",
  "........KPPPLPRRrPWPPWPPPPPppPpK........",
  "........KPPPLRRPrrGPPGPPPPPppPpK........",
  "........KPPPLRRPrrPPPPPPPPPppPpK........",
  "........KPPPLPPpppppppppppPppPpK........",
  ".......KPPPPLPPpPPPPPPPPPpPppPPpK.......",
  ".......KPPPPLPPpPPPPPPPPPpPppPPpK.......",
  ".......KPPPPLPPpPPPPPPPPPpPppPPpK.......",
  ".......KPPPPLPPpPPPPPPPPPpPppPPpK.......",
  "......KpppppLPPpPPPPPPPPPpPppppppK......",
  "......KppppppppppppppppppppppppppK......",
  "......KSSSppppppppppppppppppppSSSK......",
  ".....KSSSSSKpppppppppppppppppSSSSSK.....",
  ".....KSSSSSKKJJJJJJjKJJJJJJjKSSSSSK.....",
  ".....KSSSSSKKJJJJJJjKJJJJJJjKSSSSSK.....",
  ".....KSSSSSKKJJJJJJjKJJJJJJjKSSSSSK.....",
  "......KSSSK.KJJJJJJjKJJJJJJjKKSSSK......",
  ".......KKK..KJJJJJJjKJJJJJJjK.KKK.......",
  "............KjjjjjjjKjjjjjjjK...........",
  "............KJJJJJJjKJJJJJJjK...........",
  "............KJJJJJJjKJJJJJJjK...........",
  "...........KWWWWWGGGGWWWWGGGGK..........",
  "...........KWWWWWGGGGWWWWGGGGK..........",
  "...........KWWWWWGGGGWWWWGGGGK..........",
  "...........KbbbbbbbbbbbbbbbbbK..........",
  "............KKKKKKKKKKKKKKKKK..........."
];
/* face parts are lists of [x, y, width, height, colorLetter] */
const PIP_EYES  = [[14,15,4,1,"K"],[14,16,1,2,"W"],[17,16,1,2,"W"],[15,16,2,2,"E"],[15,16,1,1,"W"],[16,16,1,1,"E"],[23,15,4,1,"K"],[23,16,1,2,"W"],[26,16,1,2,"W"],[24,16,2,2,"E"],[24,16,1,1,"E"],[25,16,1,1,"W"]];
const PIP_BLINK = [[14,16,4,1,"K"],[23,16,4,1,"K"]];
const PIP_BROWS = {"neutral":[[14,13,4,1,"H"],[23,13,4,1,"H"]],"worried":[[14,14,1,1,"H"],[15,13,1,1,"H"],[16,12,2,1,"H"],[26,14,1,1,"H"],[25,13,1,1,"H"],[23,12,2,1,"H"]]};
const PIP_MOUTH = {"happy":[[17,21,2,1,"K"],[22,21,2,1,"K"],[18,22,1,1,"K"],[22,22,1,1,"K"],[19,22,3,1,"W"],[19,23,3,1,"K"]],"neutral":[[17,21,1,1,"K"],[18,22,5,1,"K"],[23,21,1,1,"K"]],"worried":[[19,22,3,1,"K"],[18,23,1,1,"K"],[22,23,1,1,"K"]]};
const PIP_EXTRA = {"worried":[[30,8,1,1,"A"],[29,9,3,2,"A"],[30,11,1,1,"A"]],"safe":[[4,5,1,3,"Y"],[3,6,3,1,"Y"],[35,3,1,3,"Y"],[34,4,3,1,"Y"],[37,12,1,1,"Y"],[3,16,1,1,"Y"],[30,34,10,1,"K"],[29,35,1,9,"K"],[39,35,1,9,"K"],[30,35,9,8,"N"],[30,43,1,1,"K"],[31,44,7,1,"K"],[32,45,5,1,"K"],[33,46,3,1,"K"],[34,47,1,1,"K"],[31,43,7,1,"N"],[32,44,5,1,"N"],[33,45,3,1,"N"],[34,46,1,1,"N"],[30,35,2,1,"W"],[32,40,1,1,"W"],[33,41,1,1,"W"],[34,40,1,1,"W"],[35,39,1,1,"W"],[36,38,1,1,"W"]]};   // sweat drop (worried), sparkles + shield (safe)

/* ---- 16 x 16 icons for the cards ---- */
const ICONS = {
  heart: ["................","...KKK...KKK....","..KRRRK.KRRRK...",".KRRWRRKRRRRRK..","KRRWRRRRRRRRRrK.","KRRRRRRRRRRRRrK.","KRRRRRRRRRRRRrK.",".KRRRRRRRRRRrK..","..KRRRRRRRRrK...","...KRRRRRRrK....","....KRRRRrK.....",".....KRRrK......","......KrK.......",".......K........","................","................"],
  mosquito: ["................","................","..R.KK..KKKK....","...RAAKKAAAAK...","..KARAAEEAAAAK..","..KAAREWEEAAK...","...KAAREEEEK....","....KKEREEKEK...",".....KEEREKKEK..",".....KEEERKKK...","....KEEEEEREK...","...KEKEEEKEREK..","..KEKKEKKKEKREK.","...KKEK...KEKR..","...KEK.....KEK..","....K.......K..."],
  virus: [".......K........","......KTK.......","...K..KpK...K...","..KTK.KpKK.KTK..","...KpKPPPPKpK...","....KpPLPPpK....","...KPPLPPPPPK...",".KKKPLPPPPPPKKK.","KTppPPPEPPEPppTK",".KKKPPPPPPPPKKK.","....KpPPEEpK....","...KpKPPPPKpK...","..KTK.KKpK.KTK..","...K...KpK..K...",".......KTK......","........K......."],
  drop: ["................","................",".......KK.......","......KRRK......",".....KRRRRK.....",".....KRRRRK.....","....KRRRRRrK....","...KRRRRRRrrK...","...KRRRWRRrrK...","...KRRWRRRrrK...","...KRRWRRRrrK...","...KRRRRRRrrK...","....KRRRRRrK....",".....KRRRRK.....","......KKKK......","................"],
  pill: ["..........KKK...",".........KTTTK..","........KTTTTTK.",".......KTTTTTTK.","......KTTTWTTTK.",".....KTTTWTTTTK.","....KPTTTTTTTK..","...KPPPTTTTTK...","..KPPPWPTTTK....",".KPPPWPPPTK.....","KPPPPPPPPK......","KPPPPPPPK.......","KPPPPPPK........",".KPPPPK.........","..KKKK..........","................"],
  shield: ["................","...KKKKKKKKKK...","..KNNNNNNNNnnK..","..KNNNNNNNNnnK..","..KNNNNNNNNnnK..","..KNNNNNNNWnnK..","..KNNWNNNWNnnK..","..KNNNWNWNNnnK..","..KNNNNWNNNnnK..","...KNNNNNNNnK...","....KNNNNNNK....",".....KnnnnK.....","......KnnK......",".......KK.......","................","................"],
  clock: ["................",".....KKKKKK.....","....KYYYYYYK....","...KYYWWGWYYK...","..KYWWWWEWWWYK..",".KYYWWWWEWWWYYK.",".KYWWWWWEWWWWYK.",".KYWWWWWEWWWWYK.",".KYGWWWWREEEGYK.",".KYWWWWWWWWWWYK.",".KYYWWWWWWWWYYK.","..KYWWWWWWWWYK..","...KYYWWGWYYK...","....KYYYYYYK....",".....KKKKKK.....","................"],
  friends: [".......K.K......","......KRKRK.....",".....KRRRRRK....","......KRRRK.....",".KKKKKKKRKKKKKK.","KHHHHHHKKHHHHHHK","KHSSSSHKKHSSSSHK","KSSSSSSKKSSSSSSK","KSSESESKKSSESESK","KSCSSSCKKSCSSSCK",".KSMMMK..KSMMMK.",".KKSSKK...KSSKKK","KPPPPPPK.KTTTTTT","KPPPPPPK.KTTTTTT","KPPPPPPK.KTTTTTT",".KKKKKK...KKKKKK"],
  doc: ["...KKKKKKKK.....","..KWWWWWWWWKK...","..KWWWWWWWWGGK..","..KWWWWWWWWGGK..","..KWWWWWWWWWWK..","..KWVVVQQQQWWK..","..KWWWWWWWWWWK..","..KWGGGGGGWWWK..","..KWWWWWWWWWWK..","..KWGGGGGGGWWK..","..KWWWWWWWWWWK..","..KWGGGGWWWWWK..","..KWWWWWWWWWWK..","..KWWWWWWWWWWK..","..KWWWWWWWWWWK..","...KKKKKKKKKK..."]
};

/* ---- the renderer: one tiny fillRect per pixel ---- */
function drawRows(ctx, rows) {
  rows.forEach((row, y) => [...row].forEach((ch, x) => {
    if (ch !== '.') { ctx.fillStyle = PAL[ch]; ctx.fillRect(x, y, 1, 1); }
  }));
}
function drawRects(ctx, list) {
  list.forEach(([x, y, w, h, c]) => { ctx.fillStyle = PAL[c]; ctx.fillRect(x, y, w, h); });
}

/* Pip's mood decides which parts are drawn on top of the body */
const pipCtx = document.getElementById('pip').getContext('2d');
function drawPip(mood = 'happy', blink = false) {
  pipCtx.clearRect(0, 0, 40, 60);
  drawRows(pipCtx, PIP_BASE);
  drawRects(pipCtx, blink ? PIP_BLINK : PIP_EYES);
  drawRects(pipCtx, PIP_BROWS[mood === 'worried' ? 'worried' : 'neutral']);
  drawRects(pipCtx, PIP_MOUTH[mood === 'worried' ? 'worried' : mood === 'neutral' ? 'neutral' : 'happy']);
  if (PIP_EXTRA[mood]) drawRects(pipCtx, PIP_EXTRA[mood]);
}

/* every <canvas data-icon="heart"> gets its icon */
document.querySelectorAll('canvas[data-icon]').forEach(cv => drawRows(cv.getContext('2d'), ICONS[cv.dataset.icon]));