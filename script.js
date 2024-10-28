const N = 4096;
const buffer = new Uint8Array(N*N);


const methods = {
  methodA() {
  	let total = 0;
    for (let i = 0; i < N; i++) {
    	for(let j = 0; j < N; j++) {
      	total += buffer[i * N + j];
      }
    }
    return total;
  },
  _methodB() {
  	let total = 0;
    for (let i = 0; i < N; i++) {
    	for(let j = 0; j < N; j++) {
      	total += buffer[j * N + i];
      }
    }
    return total;
  },
  _methodC() {
  	let total = 0;
    for (let i = 0; i < N*N; i++) {
      total += buffer[i];
    }
    return total;
  },
  _methodD() {
  	let total = 0;
    const limit = N*N;
    for (let i = 0; i < limit; i++) {
      total += buffer[i];
    }
    return total;
  },
  _methodE() {
  	let total = 0;
    for (let i = 0; i < buffer.length; i++) {
      total += buffer[i];
    }
    return total;
  },
  _methodF() {
  	let total = 0;
    for (const item of buffer) {
      total += item;
    }
    return total;
  }
};

function time(method) {
	const tick = performance.now();
  method();
  const tock = performance.now();
  return tock - tick;
}


async function loadWebAssemblyMethodG(url) {
  const {module, instance} = await WebAssembly.instantiateStreaming(await fetch(url));
  instance.exports.memory.grow(N*N/65535);
  return function() {
    // we aren't copying from `buffer` to wasm memory because, in a wasm-native design
    // we'd probably be keeping this all in wasm memory in the first place
    instance.exports.methodG(0,N*N);
  }
}

//methods.methodG = await loadWebAssemblyMethodG("https://cdn.glitch.global/628a41ef-7221-43c0-88e7-c0bb08c404c4/methodG.wasm?v=1730140389796");
//methods.methodGO3 = await loadWebAssemblyMethodG("https://cdn.glitch.global/628a41ef-7221-43c0-88e7-c0bb08c404c4/methodG-O3.wasm?v=1730141168262");



const resultsContainer = document.querySelector("#resultsContainer");

for(const [name, method] of Object.entries(methods)) {
  if (name.startsWith("_")) {
    continue; // ignored disabled methods for live demo
  }
  
  
	time(method); // run it once as warm up and throw away time
  const duration = time(method); // save the second run's duration
  
  const result = document.createElement("p")
  result.innerHTML = `${name.replace("method","")}: ${duration.toFixed(2)} ms (${(1000*N*N/duration).toExponential(1)} eps)`;
  resultsContainer.append(result);
}

