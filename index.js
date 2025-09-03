// CS55-13-Fall-2025-Week-02

/* Variable is defined and placed into the http package from the 'http' module */

const myhttp = require("http");

// load the core node filesystem (fs) module, using js promises instead of callbacks
const fs = require('fs').promises;

// create a function that responds to http requests
const requestListener = function( myrequest, myresponse ) {
    console.log( myrequest.url );

    if ( myrequest.url === "/" ) {
       // check request url, if root, return html file
       // special variable __dirname has absolute path of where node code is running
       fs.readFile(__dirname + "/landingpage.html") 
          .then(
            // function(contents) {...}
            contents => {
                // set http response header entry
                myresponse.setHeader("Content-Type", "text/html; charset=UTF-8");
                // return 200 OK http status
                myresponse.writeHead(200);(contents);
                // send back file contents + close response
                myresponse.end(contents);
            }
         );
    } else {
        // used if request url not root, return json file
        fs.readFile(__dirname + "/contacts.json")
            .then(
                // function(contents) {...}
                    contents => {
                // set http response header entry
                myresponse.setHeader("Content-Type", "application/json; charset=UTF-8");
                // return 200 OK http status
                myresponse.writeHead(200);
                // send back file contents + close response
                myresponse.end(contents);
               }
            );
        }
    };

// use http pacckage createServer()
// that runs a web server
const myserver = myhttp.createServer(
  // createServer() uses our function to run a request when it comes in
  requestListener
);

// have server listen on port 8080
// http://127.0.0.1:8080/
myserver.listen( 8080, "127.0.0.1");
console.log( "Server running at http://127.0.0.1:8080/");