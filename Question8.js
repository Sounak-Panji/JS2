function greet(name,callback){
    console.log(callback()+name);
    
}
function hello(){
    return "Hello! ";
}
greet('Sounak',hello);






