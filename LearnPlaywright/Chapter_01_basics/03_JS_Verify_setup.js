console.log(process.platform); // This will print the platform on which the Node.js process is running. Depending on your operating system, it will output one of the following:

// MAC - DARWIN
// WINDOWS - WIN32
// LINUX - LINUX

console.log(process.arch); // This will print the architecture of the processor on which the Node.js process is running. Depending on your system, it will output one of the following:
// x64
// arm64

console.log("Node Version:", process.version); // This will print the version of Node.js that is currently running. The output will be in the format "vX.Y.Z", where X is the major version, Y is the minor version, and Z is the patch version. For example, if you are running Node.js version 18.15.0, it will output "Node Version: v18.15.0".