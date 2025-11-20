// Super Lite anonymous chating and communication service. Designed-developed by rustemnasibullin@yahoo.com .
// A'la Telegram communication service.

var MODEL = require('./model.js');
var DAO = require('./dao.js');
var http = require("http");
// Import events module
var events = require('events');
var fs = require("fs");
// Create an eventEmitter object
var eventEmitter = new events.EventEmitter();
var url = require('url');
var idx = 0;
var express = require('express');
///var parseCookie = express.cookieParser();
var locks = new Map();
var registered = new Map();
var roots = new Map();
var branches = new Map();
var pushes = new Map();
var sippushes = new Map();
var GEOPOS = "https://api.hackertarget.com/geoip/?q=www.mail.ru";
var VECTORS = new Map();
var COMMANDS = new Map();
var MENU = new Map();
var SUBSCRIBE = new Map();

var app = express();

// configured pars
var rport = 8082;
var wport = 443;
var redirect = false;
var masterUrl = "http://m2m.avitektronix.net:443";
var dburl = 'mongodb://localhost:27017';


const { WebSocketServer } = require('ws')
const sockserver = new WebSocketServer({ port: wport })
const MongoClient = require('mongodb').MongoClient;
const assert = require('assert');

// Connection URL

// Database Name
const dbName = 'webchat';
const client = new MongoClient(dburl);

const propertiesReader = require('properties-reader');
const propertiesFilePath = `${process.env.XBUS_HOME}/METAMODEL/properties/${process.env.SRV}.properties`;
const properties = propertiesReader(propertiesFilePath);

const o = JSON.parse("{}");   
const v = JSON.parse("[]");

const WebSocket = require('ws');
var url = 'ws://m2m.avitektronix.net:443/peloton?userName=rustem';


var assets = new Array(
"OWL001-WingPLANE",
"DS0001-QCOPTER"
);


//    ----------------------   websockets definition   --------------------------
console.log("Declare WSocket reaction ");

//    ----------------------   websocket for operations  --------------------------


function sleep(milliseconds) {
  const date = Date.now();
  let currentDate = null;
  do {
    currentDate = Date.now();
  } while (currentDate - date < milliseconds);
};


const webSocketA = new WebSocket(url, {
  perMessageDeflate: false
});


const webSocketB = new WebSocket(url, {
  perMessageDeflate: false
  });



console.log("WebSocket A Connection ..... ");

webSocketA.on('message', function message(m) {
console.log('Message A came: ' + m);
});

webSocketB.on('message', function message(m) {
console.log('Message B came: ' + m);
});



//    ----------------------   websocket for read  --------------------------
console.log("WebSocket B Connection ..... ");

webSocketA.on('open', function open() {
  console.log('ConnectionA has been established.');
  runbv(webSocketA,"master");
 // runConnect(webSocketA,assets[0]);
 //  readCommands(webSocketA,assets[0]);
 // runSimul(webSocketA,assets[0]);
});

webSocketB.on('open', function open() {
  console.log('ConnectionB has been established.');
 // runConnect(webSocketB,assets[1]);
 // readCommands(webSocketB,assets[1]);
 // runSimul(webSocketB,assets[1]);
});

function runConnect(webSocket,gpsid) {
             var x = JSON.parse("{}");
             x["CMD"] = "CONNECT"; 
             x["GPSID"] = gpsid;
             webSocket.send(JSON.stringify(x));
}

function runbv(webSocket,userid) {
             var x = JSON.parse("{\"@cmd\":\"SAVETOREG\", \"data\":{\"REGISTRY_KEY\":\"TVS\\\\Forms\\\\Class Schedule\\\\\","+
   "\"USERNAME\":\"broadview\","+
   "\"REGISTRY_VALUE\":{\"dateRange\":{\"dateFrom\":\"2024-01-01\","+
   "\"dateTo\":\"2024-12-31\"},\"filters\":{\"studios\":[],"+
   "\"categories\":[],\"fitnessDisciplines\":[]}}}}");


console.log(JSON.stringify(x));
webSocket.send(JSON.stringify(x));

}


function readCommands(webSocket,gpsid) {
             var x = JSON.parse("{}");
             x["CMD"] = "CMDLIST"; 
             x["GPSID"] = gpsid;
             webSocket.send(JSON.stringify(x));
}


function runSimul(webSocket,gpsid) {


             var DL_LONG = 0.000023;
             var DL_LAT = 0.00001;
             var DL_ALT = 2.5;
             var DL_VGPS = 1.034;     
             var DL_ROLL = 0.0005;    // kren tangazh ryskaniye
             var DL_PITCH = 0.054;
             var DL_YAW = 0.009;
             var DL_FUEL = 1.5;
             var DL_DISTANCE = 1.09;


        for (var i=0; i<30; i++) {
             var x = JSON.parse("{}");
             x["CMD"] = "VECTOR"; 
             x["GPSID"] = gpsid;
             x["LONG"] = 12.56785 + DL_LONG*(Math.random()-0.5);
             x["LAT"] = 57.67876 + DL_LAT*(Math.random()-0.5);
             x["ALT"] = 520 + DL_ALT*(Math.random()-0.5);
             x["VGPS"] = 70.09 + DL_VGPS*(Math.random()-0.5);     
             x["ROLL"] = 1.0988 + DL_ROLL*(Math.random()-0.5);    // kren tangazh ryskaniye
             x["PITCH"] = 10.0989 + DL_PITCH*(Math.random()-0.5);
             x["YAW"] = 1.0989 + DL_YAW*(Math.random()-0.5);
             x["ROUTINE"] = "NONE";
             x["FUEL"] = 67 - DL_FUEL*i;
             x["DISTANCE"] = 200.89 - DL_DISTANCE*i;
             webSocket.send(JSON.stringify(x));
             sleep(1100);

        }
                                 
}














o["items"] = v;







function config() {
      xredirect=properties.get ('redirect');
      if ('true' === xredirect) redirect = true;
      masterUrl=properties.get ('masterUrl');
      dburl=properties.get ('dburl');
};

function sleep(milliseconds) {
  const date = Date.now();
  let currentDate = null;
  do {
    currentDate = Date.now();
  } while (currentDate - date < milliseconds);
}


function uuidv4() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    var r = Math.random() * 16 | 0, v = c == 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}


function saveConversation(userId, data) {
// Use connect method to connect to the server
var id;
var active = false;
client.connect(function(err) {
  assert.equal(null, err);
  active = true;
  const db = client.db(dbName);
  var convs = db.collection("conversations");
  let DATAS = data;
  let ID = userId + "." +uuidv4();
  let TIMES = new Date().getTime();
  let dbResult;
  let dbError;
  console.log(ID);
  convs.insertOne({id:ID,time:TIMES,user:userId,convesation:DATAS}, function (error, response) {

  if(error) {
       console.log('Error occurred while inserting');
  } else {
       console.log('inserted record', response.ops[0]);
  }

  });

  console.log(err);
  console.log('Connected successfully to server');

});
    
return id;

};


function clearConversation(userId) {
// Use connect method to connect to the server
var id;
var active = false;
client.connect(function(err) {
  assert.equal(null, err);
  active = true;
  const db = client.db(dbName);
  var convs = db.collection("conversations");
  var myquery = { user: userId };
  let dbResult;
  let dbError;
  convs.deleteMany(myquery,function(err, obj) {
    if (err) throw err;
    console.log(obj.result.n + " document(s) deleted");
  });
  console.log(err);
  console.log('Connected successfully to server');
});    
return id;
};


function printConversation(userId) {
// Use connect method to connect to the server
var data;
data = "{\"info\":\"NoData\"}";
return data;
};

function addOptions(res) {
    res.append('Access-Control-Allow-Methods','POST, GET, OPTIONS, HEAD');
  //  res.append('Access-Control-Allow-Headers','X-Requested-With,x-prototype-version');
  //  res.append('Access-Control-Max-Age','1728000');
  //  res.append('Connection','Keep-Alive');
  //  res.append('Content-Type','application/json');
    res.append('Access-Control-Allow-Origin','*'); 
};

function getUser(userId, userFlag){

         var uObj = new MODEL.USER();
         uObj.flag = userFlag;
         uObj.NAME = userId;
         return uObj;

};

function redirectMsg(msg) {

let options = {
  host: masterUrl,
  path: '/m2m',
  method: 'POST',
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json; charset=UTF-8'
  }
};

let request = http.request(options, (res) => {
  if (res.statusCode !== 201) {
    console.error(`Did not get a Created from the server. Code: ${res.statusCode}`);
    res.resume();
    return;
  }
});

request.write(JSON.stringify(msg));
request.end();

};


function getTData() {
         var c = new Date(); 
         console.log("Read t-data ......"+c.toISOString()); 
         let ts0 = Date.now();
         var x = JSON.parse("{}");
         let xx = Math.random() *200;
         let yy = Math.random() *500;
         let zz = Math.random() *350;
         let ts = ts0;
         x["t"] = ts;
         x["x"] = xx;
         x["y"] = yy;
         x["z"] = zz;
         v.push(x);          
         return o;
}

function getData() {
         var c = new Date(); 
         console.log("Read data ......"+c.toISOString()); 
         var o = JSON.parse("{}");   
         let xx = Math.random() *200;
         let yy = Math.random() *500;
         let ts = Date.now();
         o["time"] = ts;
         o["t"] = ts;
         o["x"] = xx;
         o["y"] = yy;
         return o;  
}

app.get('/stat', function (req, res) {
         
         let idd = req.query.mode;
         if (idd === 'tnode') {
         res.send(getTData());
         } else if (idd === 'node') {               
         res.send(getData());
         } else {
         res.send("{}");
         }
});


app.get('/COMMAND', function (req, res) {
    var data = '[]';
    var msgid = req.query.gpsid;
    console.log("CMD:"+msgid);
    // pop command 
    ldata = COMMANDS.get(msgid);
    if (ldata && ldata.length>0) {
    cmd = ldata.shift();
    } else {
    cmd = "NONE";
    }
    addOptions(res);
    res.send(cmd);
});

app.get('/VECTOR', function (req, res) {
    var data = '';
    var msgid = req.query.gpsid;
    console.log("VEC:"+msgid);
    // peek vector 
    data = VECTORS.get (msgid);
    if (data) {
//    VECTORS.delete(msgid);
    } else {
    data = "[NONE]";
    }
    addOptions(res);
    res.send(data);
});


app.get('/MENU', function (req, res) {
    var data = '';
    var msgid = req.query.gpsid;
    console.log("MENU:"+msgid);
    // peek vector 
    data = MENU.get (msgid);
    if (!data) {
    data = "[NONE]";
    }
    addOptions(res);
    res.send(data);
});


app.post('/m2m', function (req, res) {

    console.log('m2m:');
    var data = '';

    req.on('data', function(chunk) {
        data += chunk.toString();
    });

    req.on('end', function() {
        console.log(data);
    // push message 

        var msg = JSON.parse(data);
        var msgid = msg["GPSID"];
        var vec = msg["VECTOR"];
        var cmd = msg["COMMAND"];
        var menu = msg["MENU"];
        var rs = 'NONE';
        var lst;
  
        if (vec) { 
        rs = 'OK';
        if (redirect) {
            redirectMsg(msg);
        } else { 
            VECTORS.set(msgid, data);
        }
        } else if (menu){
        if (redirect) {
            redirectMsg(msg);
        } else {
            MENU.set(msgid, menu);
        }
        } else if (cmd){
        rs = 'OK';
        lst = COMMANDS.get (msgid);
        if (lst) {
        lst.push(data);
        } else {
        lst = new Array();
        lst.push(data);
        COMMANDS.set(msgid, lst);
        }
        }
  
        addOptions(res);
        res.send("["+rs+"]");
     });

});


app.get('/exit', function (req, res) {

    var data = '';
    var login = req.query.login; 
    var userObj = getUser(login, false);

    pushes.forEach(function (lpushes, key, map) {

    if (key != login) {
        console.log("Push2:" + key);
        lpushes.push(userObj); 
        console.log(key+" Pushes:" + lpushes.length);
        console.log(key+" Pushes:" + pushes.get(key).length);
    }

    });

    registered.set(login, false);
    pushes.delete(login);
    res.send("[]");

});


app.get('/init', function (req, res) {
    var dao = new DAO.DAO();
    dao.initiate();
    res.send("[Done]");
});

app.get('/online', function (req, res) {
    var data = '[';
    var login = req.query.login; 
    var start = true;
    console.log(login+" asks who is on ");

    registered.forEach(function (value, key, map) {
    if (!start) data=data+",";
    if (start) start = false;
    data = data+"\""+key+"\"";

    });

    data+="]";
    res.send(data);

});


app.post('/save', function (req, res) {
    var data = '';
    req.on('data', function(chunk) {
        data += chunk.toString();
    });

    req.on('end', function() {
    var cnv = JSON.parse(data);
    var login = cnv['user']; 
    var start = true;
    console.log(login+" saves conversation ");
    var idd =  saveConversation(login, data);
    res.send("["+idd+"]");
    });


});


app.get('/clear', function (req, res) {

    var data = '[';
    var login = req.query.login; 
    var start = true;
    console.log(login+" clears conversation ");
    var idd =  clearConversation(login);
    data+=idd;
    data+="]";
    res.send(data);

});


app.get('/pop', function (req, res) {

    console.log("Pop: ");
    var data = '[';
    var login = req.query.login; 
    var start = true;

    console.log("Notifications: "+login);

    var lpushes=pushes.get(login);
    console.log(login + " - " + lpushes);

    if (lpushes)  {
    
    lpushes.forEach(function (value, indx, arr) {
    if (!start) data=data+",";
    if (start) start = false;
    data = data+value.toJSON();
    });

    console.log(login+" Pushes:" + lpushes.length);
    if (lpushes.length>0) lpushes.splice(0);
    
    }


    data+="]";
    console.log(data);
    addOptions(res);
    res.send(data);

});

app.get('/register', function (req, res) {

    var data = '';
    var login = req.query.login;
    registered.set(login, true);

    // push for others on-line event about 
    console.log("Register: "+login);

    var cp = new Array(); 
    pushes.set(login, cp);
    var userObj = getUser(login, true);
    pushes.forEach(function (lpushes, key, map) {

    if (key != login) {
        console.log("Push2:" + key);
        lpushes.push(userObj); 
        console.log(key + "  Pushes:  " + lpushes.length);
        console.log(key + "  Pushes:  " + pushes.get(key).length);
    } else {
        var xpush = pushes.get(login);
        registered.forEach(function (xvalue, xkey, map) {
         
        if (xkey != login) {
            var userObjN = getUser(xkey, xvalue);
            xpush.push(userObjN);
        }                 
      });
    }

    });


    console.log("Registered and send callback: "+login);
    addOptions(res);
    res.send("[\'ok\']");

});



app.get('/responses', function (req, res) {

    var data = '';
    var msgid = req.query.idmsg; 
    addOptions(res);
    res.send("[]");

});

app.get('/msgsstatus', function (req, res) {

    var data = '';
    var msgids = req.query.idsmsg; 
    addOptions(res);
    res.send("[]");

});

app.get('/roots4user', function (req, res) {

    var data = '';
    var ids = req.query.idroot; 
    addOptions(res);
    res.send("[]");

});

// optional future function for SIP session pushes
app.get('/SIP', function (req, res) {

    var data = '';
    var f = req.query.FUNCTION; 
    var to = req.query.TO; 
    var from = req.query.USERID;

    addOptions(res);
    console.log("f: "+f);
    console.log("to: "+to);
    console.log("from: "+from);
 
    if (f=='PING') {
    var cp = new Array(); 
    sippushes.set(from, cp);
    }

    if (f=='APPLYCALL' || f=='APPLYVCALL') {
        var xpush = sippushes.get(to);
        if (!xpush) {
        res.send("[503]");
        return;
        } else {
        var cObj = new MODEL.CALL();
        cObj["to"] = to;
        cObj["from"] = from;
        if (f=='APPLYVCALL') {
        cObj["TYPE"] = 'VCALL';
        };
        xpush.push(cObj);

        }
    }

    if (f=='GETCALL') {
    var lpushes=sippushes.get(from);
    var data="[";
    if (lpushes)  {
    var start = true;
    lpushes.forEach(function (value, indx, arr) {
    if (!start) data=data+",";
    if (start) start = false;
    data = data+value.toJSON();
    });

    console.log(from+" Pushes:" + lpushes.length);
    if (lpushes.length>0) lpushes.splice(0);
    data+="]";
    console.log(data);
    addOptions(res);
    res.send(data);
    return;
    }
    }

    res.send("[200]");

});

app.post('/msgsend', function (req, res) {

    var data = '';

    req.on('data', function(chunk) {
        data += chunk.toString();
    });

    req.on('end', function() {
        console.log(data);
        var msg = JSON.parse(data);
        msg["id"] = idx+1;
        idx = idx+1;
        var mObj = new MODEL.MESSAGE();
        mObj.populateFromMAP(msg);
        var body = msg["body"];
        var to = msg["to"];
        var id = msg["rootid"];
        var login = msg["login"];
        var branchid=branches[id];

        if (branchid) {
            branches[idx] = branchid;
        } 

        if (to == "*") {
        registered.forEach(function (value, key, map) {
        var rootsfor = roots[idx];
        branches[idx] = idx;
        if (!rootsfor) { 
             rootsfor = new Array();
             roots[idx] = rootsfor;
             rootsfor.push(login);
        }
        rootsfor.push(key);

        });

        // push to sender to read 
        var lpushes_root=pushes.get(login);
        lpushes_root.push(mObj);
        
        } else {

          if (to) {
          var recs = to.split(",");
          var xs = recs.length;
          var rootsfor = roots[idx];
          if (!rootsfor) { 
               rootsfor = new Array();
               roots[idx] = rootsfor;
               rootsfor.push(login);
          }

          for (var i=0;i<xs; i++) {
          var lpushes=pushes.get(recs[i]);

          if (lpushes) {
          lpushes.push(mObj);
          branches[idx] = idx;
          rootsfor.push(recs[i]);
          console.log("PUshes: "+recs[i] + " - " + lpushes+"/"+mObj);
          };

          };

          // push to sender to read 
          var lpushes_root=pushes.get(login);
          lpushes_root.push(mObj);

          } else {

            // analyse id 
            console.log("Pushes as answer 2: "+id);
            var rootsfor = roots[branchid];
            var nn = rootsfor.length;
            for (var i=0;i<nn; i++) {
            console.log("Pushes branch answer: "+rootsfor[i]);
            var lpushes4=pushes.get(rootsfor[i]);
            lpushes4.push(mObj);
            }    

          }

        }

        addOptions(res);
        res.send("["+msg.id+"]");
    });

});



app.get('/checkout', function (req, res) {
        addOptions(res);
        res.send("[]");
});

app.get('/', function (req, res) {
  var typeOf = req.get("User-Agent");
  console.log("Agent: "+typeOf);
  
  var mobile = false;
  if (typeOf && typeOf.indexOf('Android')>0) mobile = true;
  
  if (mobile) {
  res.sendFile(__dirname+"/public/mindex.html");
  } else {
  res.sendFile(__dirname+"/public/index.html");
  }
});

app.get(['*.css','*.js','*.woff','*.map','*.json','*.png','*.gif','*.map','*.woff2','*.md'], function (req, res) {
  res.sendFile(__dirname+"/public/"+req.path);
});                               

app.post('/test', function (req, res) {

    var data = '';
    req.on('data', function(chunk) {
        data += chunk.toString();
    });

    req.on('end', function() {
        console.log(data);
    res.send(data);
    });

});



app.get('/', function (req, res) {

    var cmd = req.query.CMD;
    var cid = req.query.CID;
    var gpsid = req.query.GPSIDS;
    var ID;

    console.log("POS:"+req.query);

    if (cid) ID = cid;
    if (gpsid) ID = gpsid; 
    var rs;
    if ("ADDP" == cmd) {
        VECTORS.set(ID, req.query);
        console.log("POS:"+req.query);
        rs = 'OK';
    } else if ("EXECUTE" == cmd) {
        rs = 'OK';
        lst = COMMANDS.get(ID);
        console.log("CMD:"+req.query);
        if (lst) {
        lst.push(req.query);
        } else {
        lst=new Array();
        lst.push(req.query);
        COMMANDS.set(ID, lst);
        }
    }
    Object.keys(req.query).forEach(function (key) {
    });

//    console.log(key + '=' + value);

//    });
    console.log(cmd + '  ------------ m2m: --------------------------------------------------------');
    console.log(req.query);
    var data = '';
    var rs = '';
    req.on('data', function(chunk) {
        data += chunk.toString();
    });
    req.on('end', function() {
        console.log(data);
    // push message 
        addOptions(res);
        res.send("["+rs+"]");
    });

});

function isSubscribed(sid, gpsid){
         let r = false;
         lst = SUBSCRIBE.get (sid);
         if (lst) {
             lst.forEach(x=>{
             if (x===gpsid) {
                 r = true;
             }
             });
         }             
         return r;
};


function subscribe (sid, gpsid) {
         let lst;
         lst = SUBSCRIBE.get (sid);
         if (lst) {
             lst.push(gpsid);
         } else {
             lst = new Array();
             lst.push(gpsid);
             SUBSCRIBE.set(sid, lst);
         }
};

function readCommands(gpsid) {
         let lst; 
         lst = COMMANDS.get (gpsid);
         return lst;
};

function pushCommand(gpsid, cmd){
         lst = COMMANDS.get (gpsid);
         if (lst) {
         lst.push(cmd);
         } else {
         lst = new Array();
         lst.push(cmd);
         COMMANDS.set(gpsid, lst);
         }
};

function readVector(gpsid) {
         let v;
         v = VECTORS.get(gpsid);
         return v;
};

function registerVector(gpsid, dv) {
         VECTORS.set(gpsid, dv);
};

function registerMENU(gpsid, dv) {
         MENU.set(gpsid, dv);
};


// main procedure 

sockserver.on('connection', ws => {
    console.log('New client connected!')
    ws.send('connection established')

 // var sessionID = ws.upgradeReq.cookies['sid'];
 // console.log('Client connected: ${sessionID}')

    ws.on('close', () => console.log('Client has disconnected!'))
    ws.on('message', data => {
    console.log(`msg:  ${data}`);

    var cntx; 
    var msg = data.toString();
    var o = JSON.parse (msg);

    var gpsid = o.GPSID;
    var cmd = o.CMD;
    var sid = o.SID;

    if (cmd) { 
    console.log(gpsid);
    console.log(cmd);
    var xsid;

    try {

    if ("CONNECT" === cmd || "MANNED" === cmd) {
        xsid = locks[gpsid];    
        if (!xsid) {
        locks[gpsid] = xsid;
        }
        
        if (sid) {
        ws.id = sid;
        subscribe (sid, gpsid);
        console.log(`Connected Console:   ${gpsid}`);
        } else {
        console.log(`Connected Object:   ${gpsid}`);
        ws.id = gpsid; 
        }    
        let vec = readVector(gpsid); 
        ws.send(vec);
    } else if ("CMDLIST" === cmd) {
        let cmdList = readCommands(gpsid);
        if (cmdList) {
            cmdList.forEach (mc=>{
            console.log(`${gpsid}    ------------------------------    SendCommand: ${mc}`);
            ws.send(mc)});
        } 
    } else if ("VECTOR" === cmd) {
        // register vector
        var in_gpsid = o.GPSID;
        registerVector(in_gpsid, data);
        console.log(msg);
        sockserver.clients.forEach(client => {
        let uses = true;
        let xsid =  client.id;
        uses = isSubscribed(xsid, in_gpsid);  
        if (uses) console.log(`${in_gpsid}   ------------------------------: ${xsid}`);
        if (uses) client.send(msg)
        })
    } else if ("MENU" === cmd) {
        // register vector
        var in_gpsid = o.GPSID;
        registerMENU(in_gpsid, data);
        console.log(msg);
        sockserver.clients.forEach(client => {
        let uses = true;
        let xsid =  client.id;
        uses = isSubscribed(xsid, in_gpsid);  
        if (uses) console.log(`${in_gpsid}   ------------------------------: ${xsid}`);
        if (uses) client.send(msg)
        })
    } else if ("LOCKX" === cmd || "LOCKY" === cmd) {
        // unlock mobile object with contrl channel
        xsid = locks[gpsid];
        if (xsid && xsid == sid) {
        locks.remove (gpsid);
        } 
    } else {

        console.log(`Command: ${cmd}`);  
        console.log(`ID: ${ws.id}`);

        // resend command to Mobile object  
        let postponed  = true;
        sockserver.clients.forEach(client => {
        console.log(`R-ID: ${client.id}`);
            if (ws.id === client.id) {
              console.log(`Resend Command: ${cmd}`);
              client.send(msg);
            } else if (gpsid === client.id) {
                  postponed = false;
                  client.send(cmd)
            }

        });
    
        if (postponed) {
            console.log(`Posponed ID: ${gpsid}`);
            pushCommand(gpsid, cmd);
        };
        
    }

    } catch (err) {
      console.log(err.message);    
    }

    }

    if (sid) { 
    console.log(sid);
    }

 })
 ws.onerror = function () {
   console.log('websocket error')
 }
})


config();
var server = app.listen(rport, function () {
var host = server.address().address
var port = server.address().port
console.log("WebChat/M2M app listening at http://%s:%s", host, port)
console.log("WebChat/M2M app WebSocket at http://%s:%s", host, wport)
});


