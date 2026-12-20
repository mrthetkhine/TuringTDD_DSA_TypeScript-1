import Stack from "./Stack";

let opening =['[','{','('];
let closing= [']','}',')'];

function isOpening(ch:string)
{
    return opening.includes(ch);
}
function isClosing(ch:string)
{
    console.log('ch ',ch);
    return closing.includes(ch);
}
export default function validDelimiter(input:string){
    let stack=new Stack<string>();

    for(let i=0; i<input.length; i++){
        let ch = input[i];
        if(isOpening(ch)){
            stack.push(ch);
        }
        else if(isClosing(ch)){
            //console.log('closing ',ch);
            if(stack.isEmpty())
            {
                return false;
            }
            else
            {
                let openingCh = stack.pop();
                let openingIndex  = opening.indexOf(openingCh);
                let closingIndex = closing.indexOf(ch);

                if(closingIndex != openingIndex)
                {
                    return false;
                }
            }

        }
    }
    //console.log('This case ',stack);
    return stack.isEmpty();
}