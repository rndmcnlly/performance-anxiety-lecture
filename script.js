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
  methodB() {
  	let total = 0;
    for (let i = 0; i < N; i++) {
    	for(let j = 0; j < N; j++) {
      	total += buffer[j * N + i];
      }
    }
    return total;
  },
  methodC() {
  	let total = 0;
    for (let i = 0; i < N*N; i++) {
      total += buffer[i];
    }
    return total;
  },
  methodD() {
  	let total = 0;
    const limit = N*N;
    for (let i = 0; i < limit; i++) {
      total += buffer[i];
    }
    return total;
  },
  methodE() {
  	let total = 0;
    for (let i = 0; i < buffer.length; i++) {
      total += buffer[i];
    }
    return total;
  },
  methodE2() {
  	let total = 0;
    for (let i = 0; i < buffer.length; i+=4) {
      total += buffer[i] + buffer[i+1] +buffer[i+2];
    }
    return total;
  },
  methodF() {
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

