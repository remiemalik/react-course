
// use specific 
//import { apiKey , apkiSecondKey }  from './util.js'

// use default
import defaultTest from './util.js';

// use full file
import * as util from './util.js';

// use specific other name
import { apiKey , apkiSecondKey as badKeyname }  from './util.js'


console.log("My api key is; " + apiKey);
console.log("hello");
console.log("The deffault valeu is" + util.apiKey);


