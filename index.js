function reverseString(str){
    var string_list = str.split("");
    var reverse_str = "";
    for (let a of string_list){
        reverse_str = a + reverse_str;
    }
    console.log(reverse_str);
}

reverseString("vasanth");