
const canvases = {
    half: document.getElementById("halfadd"),
    full: document.getElementById("fulladd")
};

const ctxs = {
    half: canvases.half.getContext("2d"),
    full: canvases.full.getContext("2d")
};

const halfAdderRows = {
    1: document.querySelectorAll(".half-1"),
    2: document.querySelectorAll(".half-2"),
    3: document.querySelectorAll(".half-3"),
    4: document.querySelectorAll(".half-4")
};

const fullAdderRows = {
    1: document.querySelectorAll(".full-1"),
    2: document.querySelectorAll(".full-2"),
    3: document.querySelectorAll(".full-3"),
    4: document.querySelectorAll(".full-4"),
    5: document.querySelectorAll(".full-5"),
    6: document.querySelectorAll(".full-6"),
    7: document.querySelectorAll(".full-7"),
    8: document.querySelectorAll(".full-8")
};

let activeHalfAdderRow = "1";
let activeFullAdderRow = "1";

// 이미지 객체
const gateImgs = {
    and: new Image(),
    xor: new Image(),
    or: new Image()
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
    },
    full: {
        input: {
            top: { x: 25, y: 40 },
            middle: { x: 120, y: 40 },
            bottom: { x: 215, y: 40 }
        },
        halfAdder: {
            1: { startX: 62.5, startY: 100, width: 80 },
            2: { startX: 110, startY: 200, width: 80 }
        },
        gate: {
            or: { x: 86.25, y: 300 }
        },
        output: {
            top: { x: 70, y: 370 },   //carry
            bottom: { x: 170, y: 370 } //sum
        }
    }
};

const wirePath = {
    half: {
        A: {
            xor: {
                start: {
                    x: 80,
                    y: 65
                },
                mid: {
                    x: 92,
                    y: 65
                },
                second: {
                    x: 138,
                    y: 65
                },
                end: {
                    x: 150,
                    y: 65
                }
            },
            and: {
                start: {
                    x: 80,
                    y: 65
                },
                mid: {
                    x: 92,
                    y: 65
                },
                second: {
                    x: 138,
                    y: 215
                },
                end: {
                    x: 150,
                    y: 215
                }
            }
        },
        B: {
            xor: {
                start: {
                    x: 80,
                    y: 235
                },
                mid: {
                    x: 92,
                    y: 235
                },
                second: {
                    x: 138,
                    y: 85
                },
                end: {
                    x: 150,
                    y: 85
                }
            },
            and: {
                start: {
                    x: 80,
                    y: 235
                },
                mid: {
                    x: 92,
                    y: 235
                },
                second: {
                    x: 138,
                    y: 235
                },
                end: {
                    x: 150,
                    y: 235
                }
            }
        },
        xor: {
            start: {
                x: 250,
                y: 85
            },
            end: {
                x: 320,
                y: 85
            }
        },
        and: {
            start: {
                x: 250,
                y: 215
            },
            end: {
                x: 320,
                y: 215
            }
        }
    },
    full: {
        A: {
            start: { x: 55, y: 70 },
            end: { x: 82.5, y: 100 }
        },
        B: {
            start: { x: 150, y: 70 },
            end: { x: 122.5, y: 100 }
        },
        firstSum: {
            start: { x: 122.5, y: 180 },
            end: { x: 122.5, y: 200 }
        },
        C: {
            start: { x: 245, y: 70 },
            end: { x: 170, y: 200 }
        },
        firstCarry: {
            start: { x: 82.5, y: 180 },
            end: { x: 82.5, y: 300 }
        },
        secondCarry: {
            start: { x: 130, y: 280 },
            end: { x: 130, y: 300 }
        },
        secondSum: {
            start: { x: 170, y: 280 },
            end: { x: 200, y: 370 }
        },
        or: {
            start: { x: 106.25, y: 340 },
            end: { x: 100, y: 370 }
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
    },
    full: {
        input: {
            top: false,
            middle: false,
            bottom: false
        },
        halfAdder: {
            1: {
                carry: false,
                sum: false
            },
            2: {
                carry: false,
                sum: false
            }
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
    loadImage(gateImgs.or, "../image/or_rotated.png"),
    loadImage(switchImgs.On, "../image/onSwitch.jpg"),
    loadImage(switchImgs.Off, "../image/offSwitch.jpg")
])
    .then(() => {
        drawHalfAdder();
        drawFullAdder();
    })
    .catch(error => console.error(error));


// 반가산기 전체 그리기
function drawHalfAdder() {
    const ctx = ctxs.half;
    const layout = imgLayout.half;

    // 현재 입력값과 출력값
    const input = switchState.half.input;
    const output = switchState.half.output;

    drawWire(ctx, input.top, wirePath.half.A.xor);
    drawWire(ctx, input.bottom, wirePath.half.B.xor);
    drawWire(ctx, input.top, wirePath.half.A.and);
    drawWire(ctx, input.bottom, wirePath.half.B.and);

    // XOR -> 출력 전선
    drawWire(ctx, output.top, wirePath.half.xor);

    // AND -> 출력 전선
    drawWire(ctx, output.bottom, wirePath.half.and);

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

    drawHalfAdderLabels();
}

function drawHalfAdderLabels() {
    const input = switchState.half.input;
    const output = switchState.half.output;
    const layout = imgLayout.half;

    writeText(ctxs.half, input.top, layout.input.top, "A(입력)");
    writeText(ctxs.half, input.bottom, layout.input.bottom, "B(입력)");
    writeText(ctxs.half, output.top, layout.output.top, "합");
    writeText(ctxs.half, output.bottom, layout.output.bottom, "자리올림");
}

function drawFullAdder() {
    const ctx = ctxs.full;
    const layout = imgLayout.full;

    // 현재 입력값과 출력값
    const input = switchState.full.input;
    const output = switchState.full.output;

    const firstSum = calculate("xor", input.top, input.middle);
    const firstCarry = calculate("and", input.top, input.middle);
    const secondSum = calculate("xor", firstSum, input.bottom);
    const secondCarry = calculate("and", firstSum, input.bottom);
    const finalCarry = calculate("or", firstCarry, secondCarry);

    drawWire(ctx, input.top, wirePath.full.A);
    drawWire(ctx, input.middle, wirePath.full.B);
    drawWire(ctx, firstSum, wirePath.full.firstSum);
    drawWire(ctx, input.bottom, wirePath.full.C);
    drawWire(ctx, firstCarry, wirePath.full.firstCarry);
    drawWire(ctx, secondCarry, wirePath.full.secondCarry);
    drawWire(ctx, secondSum, wirePath.full.secondSum);
    drawWire(ctx, finalCarry, wirePath.full.or);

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

    ctx.drawImage(
        gateImgs.or,
        layout.gate.or.x,
        layout.gate.or.y,
        40,
        40
    );

    for (const halfadder in layout.halfAdder) {
        ctx.strokeStyle = 'black'
        ctx.strokeRect(
            layout.halfAdder[halfadder].startX,
            layout.halfAdder[halfadder].startY,
            layout.halfAdder[halfadder].width,
            layout.halfAdder[halfadder].width
        );
    }

    drawFullAdderLabels();
}

function drawFullAdderLabels() {
    const input = switchState.full.input;
    const output = switchState.full.output;
    const layout = imgLayout.full;

    writeText(ctxs.full, input.top, layout.input.top, "A");
    writeText(ctxs.full, input.middle, layout.input.middle, "B");
    writeText(ctxs.full, input.bottom, layout.input.bottom, "C(자리올림)");
    writeText(
        ctxs.full,
        false,
        layout.halfAdder[1],
        "반가산기"
    );
    writeText(
        ctxs.full,
        false,
        layout.halfAdder[2],
        "반가산기"
    );
    writeText(ctxs.full, output.top, layout.output.top, "자리올림");
    writeText(ctxs.full, output.bottom, layout.output.bottom, "합");
}

function drawWire(ctx, power, path) {
    ctx.beginPath();
    ctx.strokeStyle = power ? "skyblue" : "black";
    ctx.lineWidth = 5;

    ctx.moveTo(path.start.x, path.start.y);
    for (const point of Object.values(path)) {
        if (point !== path.start) {
            ctx.lineTo(point.x, point.y);
        }
    }

    ctx.stroke();
}

function writeText(ctx, ifOn, pos, text) {
    ctx.fillStyle = ifOn ? "skyblue" : "black";
    ctx.font = "20px Arial";
    ctx.textAlign = "center";

    let x = pos.x + imgSize.switch.width / 2;
    let y = pos.y - 10;

    if (ctx === ctxs.full) {
        if (text === "반가산기") {
            x = pos.startX + pos.width / 2;
            y = pos.startY + pos.width / 2 + 5;
        } else if (text === "합" || text === "자리올림") {
            x = pos.x + 30;
            y = pos.y + 50;
        }
    }

    ctx.fillText(text, x, y);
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
    ctxs.half.drawImage(switchImgs[switchImgKind], imgLayout.half.input[clickedLocation].x, imgLayout.half.input[clickedLocation].y, imgSize.switch.width, imgSize.switch.height);
    const inputName = clickedLocation == "top" ? "A" : "B";
    drawWire(
        ctxs.half,
        switchState.half.input[clickedLocation],
        wirePath.half[inputName].xor
    );
    drawWire(
        ctxs.half,
        switchState.half.input[clickedLocation],
        wirePath.half[inputName].and
    );


    // 출력 계산
    const a = switchState.half.input.top;
    const b = switchState.half.input.bottom;

    // XOR : 합
    switchState.half.output.top = calculate("xor", a, b);
    switchImgKind = switchState.half.output.top ? "On" : "Off";
    ctxs.half.drawImage(switchImgs[switchImgKind], imgLayout.half.output.top.x, imgLayout.half.output.top.y, imgSize.switch.width, imgSize.switch.height);
    drawWire(ctxs.half, switchState.half.output.top, wirePath.half.xor);
    // AND : 자리올림
    switchState.half.output.bottom = calculate("and", a, b);
    switchImgKind = switchState.half.output.bottom ? "On" : "Off";
    ctxs.half.drawImage(switchImgs[switchImgKind], imgLayout.half.output.bottom.x, imgLayout.half.output.bottom.y, imgSize.switch.width, imgSize.switch.height);
    drawWire(ctxs.half, switchState.half.output.bottom, wirePath.half.and);

    drawHalfAdderLabels();
    updateHalfAdderTruthTable(a, b);

    console.log(
        `입력 A: ${a}, 입력 B: ${b}, ` +
        `합(Sum): ${switchState.half.output.top}, ` +
        `자리올림(Carry): ${switchState.half.output.bottom}`
    );
});

// 전가산기 입력 처리
canvases.full.addEventListener("click", (event) => {
    const rect = canvases.full.getBoundingClientRect();

    // 캔버스의 실제 크기와 화면 표시 크기 차이 보정
    const x = (event.clientX - rect.left) *
        (canvases.full.width / rect.width);

    const y = (event.clientY - rect.top) *
        (canvases.full.height / rect.height);

    const layout = imgLayout.full;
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

    if (clickedLocation === null) return;

    switchState.full.input[clickedLocation] =
        !switchState.full.input[clickedLocation];

    const { top: a, middle: b, bottom: c } = switchState.full.input;
    const firstHalfAdder = switchState.full.halfAdder[1];
    const secondHalfAdder = switchState.full.halfAdder[2];

    firstHalfAdder.sum = calculate("xor", a, b);
    firstHalfAdder.carry = calculate("and", a, b);
    secondHalfAdder.sum = calculate("xor", firstHalfAdder.sum, c);
    secondHalfAdder.carry = calculate("and", firstHalfAdder.sum, c);

    switchState.full.output.top = calculate(
        "or",
        firstHalfAdder.carry,
        secondHalfAdder.carry
    );
    switchState.full.output.bottom = secondHalfAdder.sum;

    ctxs.full.clearRect(0, 0, canvases.full.width, canvases.full.height);
    drawFullAdder();
    updateFullAdderTruthTable(a, b, c);
});


// 논리 연산
function calculate(gateType, input1, input2) {
    switch (gateType) {
        case "and":
            return input1 && input2;

        case "xor":
            return input1 !== input2;

        case "or":
            return input1 || input2;

        default:
            throw new Error(`Unknown gate type: ${gateType}`);
    }
}

function updateHalfAdderTruthTable(a, b) {
    for (const cell of halfAdderRows[activeHalfAdderRow]) {
        cell.classList.remove("highlight");
    }

    activeHalfAdderRow = a
        ? (b ? "4" : "3")
        : (b ? "2" : "1");

    for (const cell of halfAdderRows[activeHalfAdderRow]) {
        cell.classList.add("highlight");
    }
}

function updateFullAdderTruthTable(a, b, c) {
    for (const cell of fullAdderRows[activeFullAdderRow]) {
        cell.classList.remove("highlight");
    }

    activeFullAdderRow = String(
        (a ? 4 : 0) + (b ? 2 : 0) + (c ? 1 : 0) + 1
    );

    for (const cell of fullAdderRows[activeFullAdderRow]) {
        cell.classList.add("highlight");
    }
}
