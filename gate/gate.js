// 기본 설정
const canvases = {
  not: document.getElementById('notGateCanvas'),
  and: document.getElementById('andGateCanvas'),
  or: document.getElementById('orGateCanvas'),
  xor: document.getElementById('xorGateCanvas'),
  nand: document.getElementById('nandGateCanvas'),
  nor: document.getElementById('norGateCanvas')
};

const ctxs = {
  not: canvases.not.getContext('2d'),
  and: canvases.and.getContext('2d'),
  or: canvases.or.getContext('2d'),
  xor: canvases.xor.getContext('2d'),
  nand: canvases.nand.getContext('2d'),
  nor: canvases.nor.getContext('2d')
};

const gateImgs = {
  not: new Image(),
  and: new Image(),
  or: new Image(),
  xor: new Image(),
  nand: new Image(),
  nor: new Image()
};

const switchImgs = {
  On: new Image(),
  Off: new Image()
};

const tds = {
  not : {
    1: document.querySelectorAll('not-1'),
    2: document.querySelectorAll('not-2')
  },
  and : {
    1: document.querySelectorAll('and-1'),
    2: document.querySelectorAll('and-2'),
    3: document.querySelectorAll('and-3'),
    4: document.querySelectorAll('and-4')
  },
  or : {
    1: document.querySelectorAll('or-1'),
    2: document.querySelectorAll('or-2'),
    3: document.querySelectorAll('or-3'),
    4: document.querySelectorAll('or-4')
  },
  xor : {
    1: document.querySelectorAll('xor-1'),
    2: document.querySelectorAll('xor-2'),
    3: document.querySelectorAll('xor-3'),
    4: document.querySelectorAll('xor-4')
  },
  nand : {
    1: document.querySelectorAll('nand-1'),
    2: document.querySelectorAll('nand-2'),
    3: document.querySelectorAll('nand-3'),
    4: document.querySelectorAll('nand-4')
  },
  nor : {
    1: document.querySelectorAll('nor-1'),
    2: document.querySelectorAll('nor-2'),
    3: document.querySelectorAll('nor-3'),
    4: document.querySelectorAll('nor-4')
  }
};



// 게이트, 스위치 이미지 그리기
for (const gate in gateImgs) {
  gateImgs[gate].src = `../image/${gate}.png`;

  gateImgs[gate].onload = () => {
    ctxs[gate].drawImage(
      gateImgs[gate],
      imgOffsetX.gate,
      imgOffsetY.gate,
      imgSize.gate,
      imgSize.gate
    );
  };
}

function waitForLoad(img) {
  return new Promise((resolve, reject) => {
    img.addEventListener('load', resolve, { once: true });
    img.addEventListener(
      'error',
      () => reject(new Error('스위치 이미지 로드 실패')),
      { once: true }
    );
  });
}

const offReady = waitForLoad(switchImgs.Off);
const onReady = waitForLoad(switchImgs.On);

// 로드 리스너를 등록한 뒤 src를 설정합니다.
switchImgs.Off.src = '../image/offSwitch.jpg';
switchImgs.On.src = '../image/onSwitch.jpg';

Promise.all([offReady, onReady])
  .then(() => {
    // 기존 Off.onload의 그리기 코드
    for (const gateCtx in ctxs) {
      if (gateCtx == 'not') {
        ctxs[gateCtx].drawImage(
          switchImgs.Off,
          imgOffsetX.switch.input,
          imgOffsetY.switch.mid,
          imgSize.switch.width,
          imgSize.switch.height
        );
        ctxs[gateCtx].drawImage(
          switchImgs.On,
          imgOffsetX.switch.output,
          imgOffsetY.switch.mid,
          imgSize.switch.width,
          imgSize.switch.height
        );
        drawWire(gateCtx, "Off", "input", "mid");
        drawWire(gateCtx, "On", "output", "mid");
        writeText(gateCtx, false, 'input', 'mid', 'A(입력)');
        writeText(gateCtx, true, 'output', 'mid', '출력');
      } else {
        ctxs[gateCtx].drawImage(
          switchImgs.Off,
          imgOffsetX.switch.input,
          imgOffsetY.switch.top,
          imgSize.switch.width,
          imgSize.switch.height
        );
        ctxs[gateCtx].drawImage(
          switchImgs.Off,
          imgOffsetX.switch.input,
          imgOffsetY.switch.bottom,
          imgSize.switch.width,
          imgSize.switch.height
        );
        ctxs[gateCtx].drawImage(
          switchImgs.Off,
          imgOffsetX.switch.output,
          imgOffsetY.switch.mid,
          imgSize.switch.width,
          imgSize.switch.height
        );
        drawWire(gateCtx, "Off", "input", "top");
        drawWire(gateCtx, "Off", "input", "bottom");
        drawWire(gateCtx, "Off", "output", "mid");

        writeText(gateCtx, false, 'input', 'top', 'A(입력)');
        writeText(gateCtx, false, 'input', 'bottom', 'B(입력)');
        writeText(
          gateCtx,
          gateCtx == "nand" || gateCtx == "nor",
          'output',
          'mid',
          '출력'
        );
      }
        
    }


    ctxs['nand'].drawImage(
      switchImgs.On,
      imgOffsetX.switch.output,
      imgOffsetY.switch.mid,
      imgSize.switch.width,
      imgSize.switch.height
    );
    drawWire('nand', "On", "output", "mid");
    ctxs['nor'].drawImage(
      switchImgs.On,
      imgOffsetX.switch.output,
      imgOffsetY.switch.mid,
      imgSize.switch.width,
      imgSize.switch.height
    );
    drawWire('nor', "On", "output", "mid");
  })
  .catch((error) => console.error(error));

//세부조정
const imgSize = {
  gate: 100,
  switch: {
    width: 80,
    height: 40 // 너비/2, 이미지 바꾸면 조정해야 함.
  }
};

const imgOffsetX = {
  gate: 150, // 캔버스 너비/2 - gate 너비/2
  switch: {
    input: 20,
    output: 300 // 캔버스 너비 - switch 너비 - 20
  }
};

const imgOffsetY = {
  gate: 75,
  switch: {
    mid: 105, // 1입력, 출력 | 캔버스 높이/2 - switch 높이/2
    top: 60, // 2입력 | 캔버스 높이/2 - switch 높이/2 +- 45
    bottom: 150
  }
};

//입력 처리
let switchState = {
  not: {
    input: false,
    output: true
  },
  and: {
    input: { top: false, bottom: false },
    output: false
  },
  or: {
    input: { top: false, bottom: false },
    output: false
  },
  xor: {
    input: { top: false, bottom: false },
    output: false
  },
  nand: {
    input: { top: false, bottom: false },
    output: true
  },
  nor: {
    input: { top: false, bottom: false },
    output: true
  }
};

for (const gateCtx in ctxs) {
  ctxs[gateCtx].canvas.addEventListener('click', (event) => {
    const rect = ctxs[gateCtx].canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const inputClicked = {
      top:
        x >= imgOffsetX.switch.input &&
        x <= imgOffsetX.switch.input + imgSize.switch.width &&
        y >= imgOffsetY.switch.top &&
        y <= imgOffsetY.switch.top + imgSize.switch.height,
      mid:
        x >= imgOffsetX.switch.input &&
        x <= imgOffsetX.switch.input + imgSize.switch.width &&
        y >= imgOffsetY.switch.mid &&
        y <= imgOffsetY.switch.mid + imgSize.switch.height,
      bottom:
        x >= imgOffsetX.switch.input &&
        x <= imgOffsetX.switch.input + imgSize.switch.width &&
        y >= imgOffsetY.switch.bottom &&
        y <= imgOffsetY.switch.bottom + imgSize.switch.height
    };

    if (gateCtx === 'not' && inputClicked.mid) {
      //입력 부분
      let removeRow = switchState.not.input ? '2' : '1';
      let addRow = switchState.not.input ? '1' : '2';
      removeHighlight('not', removeRow);
      addHighlight('not', addRow);

      switchState.not.input = !switchState.not.input;
      let switchKind = switchState.not.input ? 'On' : 'Off';
      ctxs.not.drawImage(
        switchImgs[switchKind],
        imgOffsetX.switch.input,
        imgOffsetY.switch.mid,
        imgSize.switch.width,
        imgSize.switch.height
      );
      drawWire('not', switchKind, 'input', 'mid');
      writeText('not', switchState.not.input, 'input', 'mid', 'A(입력)')
      //출력 부분
      switchState.not.output = calculate('not', switchState.not.input);
      switchKind = switchState.not.output ? 'On' : 'Off';
      ctxs.not.drawImage(
        switchImgs[switchKind],
        imgOffsetX.switch.output,
        imgOffsetY.switch.mid,
        imgSize.switch.width,
        imgSize.switch.height
      );
      drawWire('not', switchKind, 'output', 'mid');
      writeText('not', switchState.not.output, 'output', 'mid', '출력')


      console.log(
        `게이트 : ${gateCtx} , 입력 : ${switchState.not.input} , 출력 : ${switchState.not.output}`
      );
    } else if (gateCtx !== 'not' && (inputClicked.top || inputClicked.bottom)) {
      let removeRow;
      if (switchState[gateCtx].input.top) {
        removeRow = switchState[gateCtx].input.bottom ? '4' : '3';
      }
      else {
        removeRow = switchState[gateCtx].input.bottom ? '2' : '1';
      }
      removeHighlight(gateCtx, removeRow);
      //입력 부분
      const inputLocate = inputClicked.top ? 'top' : 'bottom';
      switchState[gateCtx].input[inputLocate] =
        !switchState[gateCtx].input[inputLocate];
      let switchKind =
        switchState[gateCtx].input[inputLocate] ? 'On' : 'Off';
      ctxs[gateCtx].drawImage(
        switchImgs[switchKind],
        imgOffsetX.switch.input,
        imgOffsetY.switch[inputLocate],
        imgSize.switch.width,
        imgSize.switch.height
      );
      drawWire(gateCtx, switchKind, 'input', inputLocate);
      writeText(gateCtx, switchState[gateCtx].input[inputLocate], 'input', inputLocate, inputLocate === 'top' ? 'A(입력)' : 'B(입력)')
      let addRow;
      if (switchState[gateCtx].input.top) {
        addRow = switchState[gateCtx].input.bottom ? '4' : '3';
        consle.log('top true');
      }
      else {
        addRow = switchState[gateCtx].input.bottom ? '2' : '1';
      }
      addHighlight(gateCtx, addRow);
      //출력 부분

      const outputState = calculate(
        gateCtx,
        switchState[gateCtx].input.top,
        switchState[gateCtx].input.bottom
      );
      switchKind = outputState ? 'On' : 'Off';
      if (switchState[gateCtx].output != outputState) {
        switchState[gateCtx].output = outputState;
        ctxs[gateCtx].drawImage(
          switchImgs[switchKind],
          imgOffsetX.switch.output,
          imgOffsetY.switch.mid,
          imgSize.switch.width,
          imgSize.switch.height
        );
        drawWire(gateCtx, switchKind, 'output', 'mid');
        writeText(gateCtx, switchState[gateCtx].output, 'output', 'mid', '출력')
      }
      console.log(
        `게이트 : ${gateCtx} , 입력 : ${switchState[gateCtx].input.top}, ${switchState[gateCtx].input.bottom} , 출력 : ${switchState[gateCtx].output}`
      );
    }
  });
}

function calculate(gateType, input1, input2) {
  // input은 불리언 | not의 경우 input2 처리하지 않음
  switch (gateType) {
    case 'not':
      return !input1;
    case 'and':
      return input1 && input2;
    case 'or':
      return input1 || input2;
    case 'xor':
      return input1 !== input2;
    case 'nand':
      return !(input1 && input2);
    case 'nor':
      return !(input1 || input2);
    default:
      throw new Error(`Unknown gate type: ${gateType}`);
  }
}

function drawWire(gate, power, direction, location) {
  ctxs[gate].beginPath();
  ctxs[gate].strokeStyle = power == "On" ? 'skyblue' : 'black';
  ctxs[gate].lineWidth = 5;
  let startX;
  let endX;
  let startY;
  let endY;
  //그리는 위치 조정
  if (direction == 'input') {
    startX = imgOffsetX.switch.input + imgSize.switch.width;
    endX = imgOffsetX.gate;
  }
  else if (direction == 'output') {
    startX = imgOffsetX.gate + imgSize.gate;
    endX = imgOffsetX.switch.output;
  }
  if (location == 'top') {
    startY = imgOffsetY.switch.top + imgSize.switch.height/2;
  }
  else if (location == 'mid') {
    startY = imgOffsetY.switch.mid + imgSize.switch.height/2;
  }
  else if (location == 'bottom') {
    startY = imgOffsetY.switch.bottom + imgSize.switch.height/2;
  }
  endY = startY;

  ctxs[gate].moveTo(startX, startY);
  ctxs[gate].lineTo(endX, endY);
  ctxs[gate].stroke();
}

function writeText(gate, ifOn, direction, location, text) {
  ctxs[gate].fillStyle = ifOn ? 'skyblue' : 'black';
  ctxs[gate].font = "20px Arial";
  ctxs[gate].textAlign = "center";
  const x = imgOffsetX.switch[direction] + imgSize.switch.width / 2;
  const y = imgOffsetY.switch[location] - 10;

  ctxs[gate].fillText(text, x, y);
}

function addHighlight(gate, row) {
for (const td of tds[gate][row]) {
    td.classList.add('highlight');
    console.log(td);
  }
}

function removeHighlight(gate, row) {
  for (const td of tds[gate][row]) {
    td.classList.remove('highlight');
    console.log('td');
  }
}