const canvases = {
    half : document.getElementById("halfadd"),
    full : document.getElementById("fulladd")
};

const ctxs = {
    half : canvases.half.getContext("2d"),
    full : canvases.full.getContext("2d")
};

const gateImgs = {
    and : new Image(),
    or : new Image(),
    xor : new Image()
};

const switchImgs = {
    on : new Image(),
    off : new Image()
};

switchImgs.off.onload() = () => {
    
};