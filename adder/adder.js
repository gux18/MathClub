
const canvases = {
    half: document.getElementById("halfadd"),
    full: document.getElementById("fulladd")
};

const ctxs = {
    half: canvases.half.getContext("2d"),
    full: canvases.full.getContext("2d")
};

// 이미지 객체
const gateImgs = {
    and: new Image(),
    xor: new Image()
};

const switchImgs = {
    On: new Image(),
    Off: new Image()
};

// 이미지 크기
const imgSize = {
    gate: {
        width: 100,
        height: 100
    },
    switch: {
        width: 60,
        height: 30
    }
};

// 이미지 배치 정보
// 모든 이미지의 위치를 이 객체에서 관리
const imgLayout = {
    half: {
        input: {
            top: { x: 20, y: 50 },
            bottom: { x: 20, y: 220 }
        },

        gate: {
            xor: { x: 150, y: 35 },
            and: { x: 150, y: 165 }
        },

        output: {
            top: { x: 320, y: 70 },    // XOR : Sum
            bottom: { x: 320, y: 200 } // AND : Carry
        }
    }
};

// 스위치 상태
let switchState = {
    half: {
        input: {
            top: false,
            bottom: false
        },

        output: {
            top: false,
            bottom: false
        }
    }
};

// 이미지 로드 함수
function loadImage(img, src) {
    return new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = () => reject(
            new Error(`이미지 로드 실패: ${src}`)
        );
        img.src = src;
    });
}

// 이미지 로드 후 초기 화면 구성
Promise.all([
    loadImage(gateImgs.and, "../image/and.png"),
    loadImage(gateImgs.xor, "../image/xor.png"),
    loadImage(switchImgs.On, "../image/onSwitch.jpg"),
    loadImage(switchImgs.Off, "../image/offSwitch.jpg")
])
.then(() => {
    drawHalfAdder();
})
.catch(error => console.error(error));


// 반가산기 전체 그리기
function drawHalfAdder() {
    const ctx = ctxs.half;
    const layout = imgLayout.half;

    // 현재 입력값과 출력값
    const input = switchState.half.input;
    const output = switchState.half.output;

    // 입력 -> XOR 게이트 전선
    drawinputWire(
        ctx,
        input.top,
        "top",
        "xor"
    );

    drawinputWire(
        ctx,
        input.bottom,
        "bottom",
        "xor"
    );

    // 입력 -> AND 게이트 전선
    drawinputWire(
        ctx,
        input.top,
        "top",
        "and"
    );

    drawinputWire(
        ctx,
        input.bottom,
        "bottom",
        "and"
    );

    // XOR -> 출력 전선
    drawOutputWire(
        ctx,
        output.top,
        layout.gate.xor,
        layout.output.top
    );

    // AND -> 출력 전선
    drawOutputWire(
        ctx,
        output.bottom,
        layout.gate.and,
        layout.output.bottom
    );

    // 입력 스위치 그리기
    for (const location in input) {
        const pos = layout.input[location];
        const kind = input[location] ? "On" : "Off";

        ctx.drawImage(
            switchImgs[kind],
            pos.x,
            pos.y,
            imgSize.switch.width,
            imgSize.switch.height
        );
    }

    // 게이트 이미지 그리기
    ctx.drawImage(
        gateImgs.xor,
        layout.gate.xor.x,
        layout.gate.xor.y,
        imgSize.gate.width,
        imgSize.gate.height
    );

    ctx.drawImage(
        gateImgs.and,
        layout.gate.and.x,
        layout.gate.and.y,
        imgSize.gate.width,
        imgSize.gate.height
    );

    // 출력 스위치 그리기
    for (const location in output) {
        const pos = layout.output[location];
        const kind = output[location] ? "On" : "Off";

        ctx.drawImage(
            switchImgs[kind],
            pos.x,
            pos.y,
            imgSize.switch.width,
            imgSize.switch.height
        );
    }
}


// 입력 전선 그리기
function drawinputWire(ctx, power, inputPos, gatePos) {
    if (ctx == ctxs.half) {
    const startX = imgLayout.half.input[inputPos].x + imgSize.switch.width;
    const startY = imgLayout.half.input[inputPos].y + imgSize.switch.height / 2;
    let endX = imgLayout.half.gate[gatePos].x;
    const endY = (inputPos == "top" && gatePos == "xor") || (inputPos == "bottom" && gatePos == "and") ? startY : imgLayout.half.gate[gatePos].y + imgSize.gate.height/2;
    console.log(inputPos, gatePos, startY, endY);
    ctx.beginPath();
    ctx.strokeStyle = power ? "skyblue" : "black";
    ctx.lineWidth = 5;

    ctx.moveTo(startX, startY);

    // 중간 지점을 거쳐 게이트에 연결
    const midX = {
        first : (startX + endX) * 2/ 5,
        second : (startX + endX) * 3 / 5
    };

    ctx.lineTo(midX.first, startY);
    ctx.lineTo(midX.second, endY);
    ctx.lineTo(endX, endY);

    ctx.stroke();
    }
    else { //전가산기

    }
}


// 출력 전선 그리기
function drawOutputWire(ctx, power, gatePos, outputPos) {
    const startX = gatePos.x + imgSize.gate.width;
    const startY = gatePos.y + imgSize.gate.height / 2;

    const endX = outputPos.x;
    const endY = outputPos.y + imgSize.switch.height / 2;

    ctx.beginPath();
    ctx.strokeStyle = power ? "skyblue" : "black";
    ctx.lineWidth = 5;

    ctx.moveTo(startX, startY);
    ctx.lineTo(endX, endY);

    ctx.stroke();
}


// 반가산기 입력 처리
canvases.half.addEventListener("click", (event) => {
    const rect = canvases.half.getBoundingClientRect();

    // 캔버스의 실제 크기와 화면 표시 크기 차이 보정
    const x = (event.clientX - rect.left) *
        (canvases.half.width / rect.width);

    const y = (event.clientY - rect.top) *
        (canvases.half.height / rect.height);

    const layout = imgLayout.half;

    // 클릭된 입력 스위치 확인
    let clickedLocation = null;

    for (const location in layout.input) {
        const pos = layout.input[location];

        const clicked =
            x >= pos.x &&
            x <= pos.x + imgSize.switch.width &&
            y >= pos.y &&
            y <= pos.y + imgSize.switch.height;

        if (clicked) {
            clickedLocation = location;
            break;
        }
    }

    // 입력 스위치가 클릭되지 않았다면 종료
    if (clickedLocation === null) return;

    // 입력 상태 변경
    switchState.half.input[clickedLocation] =
        !switchState.half.input[clickedLocation];

    let switchImgKind = switchState.half.input[clickedLocation] ? "On" : "Off";
    ctxs.half.drawImage(switchImgs[switchImgKind], imgLayout.half.input[clickedLocation].x, imgLayout.half.input[clickedLocation].y, imgSize.switch.width, imgSize.switch.height );
    drawinputWire(ctxs.half, switchState.half.input[clickedLocation], clickedLocation, "xor");
    drawinputWire(ctxs.half, switchState.half.input[clickedLocation], clickedLocation, "and");
    

    // 출력 계산
    const a = switchState.half.input.top;
    const b = switchState.half.input.bottom;

    // XOR : 합
    switchState.half.output.top = calculate("xor", a, b);
    switchImgKind = switchState.half.output.top ? "On" : "Off";
    ctxs.half.drawImage(switchImgs[switchImgKind], imgLayout.half.output.top.x, imgLayout.half.output.top.y, imgSize.switch.width, imgSize.switch.height );
    drawOutputWire(ctxs.half, switchState.half.output.top, imgLayout.half.gate.xor, imgLayout.half.output.top);
    // AND : 자리올림
    switchState.half.output.bottom = calculate("and", a, b);
    switchImgKind = switchState.half.output.bottom ? "On" : "Off";
    ctxs.half.drawImage(switchImgs[switchImgKind], imgLayout.half.output.bottom.x, imgLayout.half.output.bottom.y, imgSize.switch.width, imgSize.switch.height );
    drawOutputWire(ctxs.half, switchState.half.output.bottom, imgLayout.half.gate.and, imgLayout.half.output.bottom);


    console.log(
        `입력 A: ${a}, 입력 B: ${b}, ` +
        `합(Sum): ${switchState.half.output.top}, ` +
        `자리올림(Carry): ${switchState.half.output.bottom}`
    );
});


// 논리 연산
function calculate(gateType, input1, input2) {
    switch (gateType) {
        case "and":
            return input1 && input2;

        case "xor":
            return input1 !== input2;

        default:
            throw new Error(`Unknown gate type: ${gateType}`);
    }
}
